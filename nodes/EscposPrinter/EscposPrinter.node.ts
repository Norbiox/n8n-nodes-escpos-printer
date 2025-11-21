import type { IExecuteFunctions, INodeExecutionData, INodeType, INodeTypeDescription } from 'n8n-workflow';
import { NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';
import { nodeProperties } from './resources';
import type {
	BarcodeContentBlock,
	ContentBlock,
	ImageContentBlock,
	PrinterCredentials,
	QRCodeContentBlock,
	ResolvedBlockSettings,
	TextContentBlock,
} from './types';
import {
	createGlobalSettings,
	createPrinterOptions,
	EscposPrinterExecutor,
	resolveBlockSettings,
	validateContentBlock,
	validatePrinterCredentials,
} from './utils';

/**
 * ESC/POS Printer Node
 * Allows printing to ESC/POS compatible printers via network or USB
 */
export class EscposPrinter implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'ESC/POS Printer',
		name: 'escposPrinter',
		icon: { light: 'file:../../icons/printer.svg', dark: 'file:../../icons/printer.dark.svg' },
		group: ['output'],
		version: 1,
		subtitle: '={{$parameter["printer"]}}',
		description: 'Print to ESC/POS compatible printers (network or USB)',
		defaults: {
			name: 'ESC/POS Printer',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		credentials: [
			{
				name: 'escposPrinterNetworkApi',
				required: false,
				displayOptions: {
					show: {
						printer: ['network'],
					},
				},
			},
			{
				name: 'escposPrinterUSBApi',
				required: false,
				displayOptions: {
					show: {
						printer: ['usb'],
					},
				},
			},
		],
		properties: nodeProperties,
	};

	/**
	 * Execute the print job
	 */
	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const resultItems: INodeExecutionData[] = [];

		for (let itemIndex = 0; itemIndex < items.length; itemIndex++) {
			let executor: EscposPrinterExecutor | null = null;

			try {
				const item = items[itemIndex];

				// Get node parameters
				const printerType = this.getNodeParameter('printer', itemIndex) as string;
				const encoding = this.getNodeParameter('encoding', itemIndex, 'UTF8') as string;
				const cutPaper = this.getNodeParameter('cutPaper', itemIndex, true) as boolean;

				// Get advanced settings
				const advancedSettingsInput = this.getNodeParameter('advancedSettings', itemIndex, {}) as Record<
					string,
					unknown
				>;

				// Get global formatting settings
				const globalSettings = createGlobalSettings({
					alignment: (advancedSettingsInput.globalAlignment as string) || 'left',
					bold: (advancedSettingsInput.globalBold as boolean) || false,
					underline: (advancedSettingsInput.globalUnderline as boolean) || false,
					width: (advancedSettingsInput.globalWidth as number) || 1,
					height: (advancedSettingsInput.globalHeight as number) || 1,
					lineSpacing: (advancedSettingsInput.globalLineSpacing as number) || 0,
					reverseMode: (advancedSettingsInput.globalReverseMode as boolean) || false,
					font: (advancedSettingsInput.globalFont as string) || 'A',
				});

				// Get content blocks
				const contentsWrapper = this.getNodeParameter('contents', itemIndex) as {
					values: Array<Record<string, unknown>>;
				};

				if (!contentsWrapper?.values || contentsWrapper.values.length === 0) {
					throw new NodeOperationError(this.getNode(), 'No content blocks specified');
				}

				// Get credentials
				const credentialsInput =
					printerType === 'network'
						? await this.getCredentials('escposPrinterNetworkApi')
						: await this.getCredentials('escposPrinterUSBApi');

				if (!credentialsInput) {
					throw new NodeOperationError(
						this.getNode(),
						`No credentials configured for ${printerType} printer`,
					);
				}

				// Build printer credentials object
				const printerCredentials: PrinterCredentials = {
					type: printerType as 'network' | 'usb',
				};

				const credentialsData = credentialsInput as {
					ipAddress?: string;
					port?: number;
					devicePath?: string;
				};

				if (printerType === 'network') {
					printerCredentials.ipAddress = credentialsData.ipAddress ?? '';
					printerCredentials.port = credentialsData.port || 9100;
				} else {
					printerCredentials.devicePath = credentialsData.devicePath ?? '';
				}

				// Validate credentials
				validatePrinterCredentials(printerCredentials);

				// Create printer executor
				const printerOptions = createPrinterOptions(printerCredentials);
				executor = new EscposPrinterExecutor(printerType as 'network' | 'usb', printerOptions);

				// Collect all content blocks
				const printBlocks: Array<{
					type: 'text' | 'barcode' | 'qrcode' | 'image';
					content: string;
					settings: ResolvedBlockSettings;
				}> = [];

				let blocksPrinted = 0;

				// Process each content block and collect them
				for (const blockData of contentsWrapper.values) {
					const blockType = blockData.type as string;

					// Flatten advancedOptions into the block data
					// The UI nests them, but our types expect them at the top level
					let flattenedBlock = { ...blockData };
					if (blockData.advancedOptions) {
						flattenedBlock = { ...flattenedBlock, ...blockData.advancedOptions };
					}

					// Create content block with proper typing
					const contentBlock: ContentBlock = flattenedBlock as unknown as ContentBlock;

					// Validate the block
					validateContentBlock(contentBlock);

					// Resolve block settings (merge global + per-block)
					const resolvedSettings = resolveBlockSettings(contentBlock, globalSettings);

					// Add block to print queue
					switch (blockType) {
						case 'text': {
							const textBlock = contentBlock as TextContentBlock;
							printBlocks.push({
								type: 'text',
								content: textBlock.text,
								settings: resolvedSettings,
							});
							blocksPrinted++;
							break;
						}

						case 'barcode': {
							const barcodeBlock = contentBlock as BarcodeContentBlock;
							printBlocks.push({
								type: 'barcode',
								content: barcodeBlock.value,
								settings: resolvedSettings,
							});
							blocksPrinted++;
							break;
						}

						case 'qrcode': {
							const qrBlock = contentBlock as QRCodeContentBlock;
							printBlocks.push({
								type: 'qrcode',
								content: qrBlock.data,
								settings: resolvedSettings,
							});
							blocksPrinted++;
							break;
						}

						case 'image': {
							const imageBlock = contentBlock as ImageContentBlock;
							printBlocks.push({
								type: 'image',
								content: imageBlock.url,
								settings: resolvedSettings,
							});
							blocksPrinted++;
							break;
						}

						default:
							throw new NodeOperationError(
								this.getNode(),
								`Unknown content block type: ${blockType}`,
							);
					}
				}

				// Execute the complete print job with all blocks at once
				await executor.printJob(printBlocks, cutPaper);

				// Add print result to item
				item.json.printResult = {
					success: true,
					message: `Successfully printed ${blocksPrinted} block(s)`,
					blocksPrinted,
					paperCut: cutPaper,
					printerType,
					encoding,
					timestamp: new Date().toISOString(),
				};

				resultItems.push(item);
			} catch (error) {
				// Handle errors
				if (this.continueOnFail()) {
					resultItems.push({
						json: this.getInputData(itemIndex)[0].json,
						error,
						pairedItem: itemIndex,
					});
				} else {
					if (error instanceof Error && error.message) {
						throw new NodeOperationError(this.getNode(), error, {
							itemIndex,
						});
					}
					throw new NodeOperationError(this.getNode(), 'An error occurred during printing', {
						itemIndex,
					});
				}
			}
		}

		return [resultItems];
	}
}
