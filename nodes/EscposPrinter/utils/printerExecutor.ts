/* eslint-disable @n8n/community-nodes/no-restricted-imports, @typescript-eslint/no-require-imports, @typescript-eslint/no-explicit-any, @n8n/community-nodes/no-restricted-globals */
/**
 * Printer executor
 * Handles actual communication with escpos printers
 * Note: This file uses escpos library which requires suppress eslint rules for local development
 * Uses setTimeout/clearTimeout for timeout protection to prevent printer hangs
 */

import type { ResolvedBlockSettings } from '../types';

/**
 * Interface for printer executor
 * Abstracts printer communication
 */
export interface IPrinterExecutor {
	printJob(
		blocks: Array<{
			type: 'text' | 'barcode' | 'qrcode' | 'image';
			content: string;
			settings: ResolvedBlockSettings;
		}>,
		shouldCut: boolean,
	): Promise<void>;
}

/**
 * Escpos printer executor
 * Uses the escpos library to communicate with printers
 * The escpos library uses a callback-based fluent API
 */
export class EscposPrinterExecutor implements IPrinterExecutor {
	private connectionType: 'network' | 'usb';
	private connectionOptions: { host?: string; port?: number; path?: string };

	constructor(connectionType: 'network' | 'usb', connectionOptions: { host?: string; port?: number; path?: string }) {
		this.connectionType = connectionType;
		this.connectionOptions = connectionOptions;
	}

	/**
	 * Execute a complete print job with all content blocks
	 */
	async printJob(
		blocks: Array<{
			type: 'text' | 'barcode' | 'qrcode' | 'image';
			content: string;
			settings: ResolvedBlockSettings;
		}>,
		shouldCut: boolean,
	): Promise<void> {
		return new Promise<void>((resolve, reject) => {
			let timeoutHandle: NodeJS.Timeout | null = null;
			let isResolved = false;

			const cleanup = () => {
				if (timeoutHandle) {
					clearTimeout(timeoutHandle);
				}
			};

			const safeResolve = () => {
				if (!isResolved) {
					isResolved = true;
					cleanup();
					resolve();
				}
			};

			const safeReject = (error: Error) => {
				if (!isResolved) {
					isResolved = true;
					cleanup();
					reject(error);
				}
			};

			try {
				const Escpos = require('escpos');
				let device: any;

				// Set timeout for entire operation (30 seconds)
				timeoutHandle = setTimeout(() => {
					safeReject(new Error('Print job timed out after 30 seconds'));
					// Try to force close device
					try {
						if (device) {
							device.close(() => {
								/* ignore */
							});
						}
					} catch {
						/* ignore */
					}
				}, 30000);

				// Create device
				if (this.connectionType === 'network') {
					const { Network } = Escpos;
					device = new Network(
						this.connectionOptions.host,
						this.connectionOptions.port || 9100,
					);
				} else if (this.connectionType === 'usb') {
					const { USB } = Escpos;
					device = new USB(this.connectionOptions.path);
				} else {
					safeReject(new Error(`Unknown connection type: ${this.connectionType}`));
					return;
				}

				// Add error handler to device
				device.on('error', (err: Error) => {
					safeReject(new Error(`Device error: ${err.message}`));
				});

				// Open device and execute all commands
				device.open((err: Error | null) => {
					if (err) {
						safeReject(new Error(`Failed to open printer: ${err.message}`));
						return;
					}

					try {
						const printer = new Escpos.Printer(device);

						// Process each block
						let qrcodeCount = 0;
						let imageCount = 0;

						for (let i = 0; i < blocks.length; i++) {
							const block = blocks[i];
							const isQRCode = block.type === 'qrcode';
							const isImage = block.type === 'image';

							// For async operations (QR, image), we need to handle them specially
							if (isQRCode) {
								qrcodeCount++;
							} else if (isImage) {
								imageCount++;
							} else {
								// Synchronous operations (text, barcode)
								this.executeBlock(printer, block);
							}
						}

						// If there are no async operations, proceed to cut and close
						if (qrcodeCount === 0 && imageCount === 0) {
							if (shouldCut) {
								printer.cut();
							}
							printer.close();
							device.close((closeErr: Error | null) => {
								if (closeErr) {
									safeReject(new Error(`Failed to close printer: ${closeErr.message}`));
								} else {
									safeResolve();
								}
							});
						} else {
							// Handle async operations
							let asyncOperationCount = 0;
							let completedCount = 0;
							let hasError = false;

							// First, count total async operations we'll process
							const asyncBlocks = blocks.filter((b) => b.type === 'qrcode' || b.type === 'image');
							asyncOperationCount = asyncBlocks.length;

							// Process async operations
							for (let i = 0; i < blocks.length; i++) {
								const block = blocks[i];

								if (block.type === 'qrcode') {
									// Synchronous alignment before async QR
									printer.align(this.mapAlignment(block.settings.alignment));

									printer.qrimage(block.content, (qrErr: Error | null) => {
										if (qrErr) {
											if (!hasError) {
												hasError = true;
												safeReject(new Error(`Failed to print QR code: ${qrErr.message}`));
											}
											return;
										}

										completedCount++;
										printer.align('lt').newLine();

										// If all async operations are done
										if (completedCount === asyncOperationCount) {
											if (shouldCut) {
												printer.cut();
											}
											printer.close();
											device.close((closeErr: Error | null) => {
												if (closeErr) {
													safeReject(new Error(`Failed to close printer: ${closeErr.message}`));
												} else {
													safeResolve();
												}
											});
										}
									});
								} else if (block.type === 'image') {
									// Synchronous alignment before async image
									printer.align(this.mapAlignment(block.settings.alignment));

									printer.image(block.content, (imgErr: Error | null) => {
										if (imgErr) {
											if (!hasError) {
												hasError = true;
												safeReject(new Error(`Failed to print image: ${imgErr.message}`));
											}
											return;
										}

										completedCount++;
										printer.align('lt').newLine();

										// If all async operations are done
										if (completedCount === asyncOperationCount) {
											if (shouldCut) {
												printer.cut();
											}
											printer.close();
											device.close((closeErr: Error | null) => {
												if (closeErr) {
													safeReject(new Error(`Failed to close printer: ${closeErr.message}`));
												} else {
													safeResolve();
												}
											});
										}
									});
								}
							}
						}
					} catch (error) {
						if (error instanceof Error) {
							safeReject(new Error(`Print job failed: ${error.message}`));
						} else {
							safeReject(new Error(`Print job failed: ${JSON.stringify(error)}`));
						}
					}
				});
			} catch (error) {
				if (error instanceof Error) {
					safeReject(new Error(`Printer initialization failed: ${error.message}`));
				} else {
					safeReject(new Error(`Printer initialization failed: ${JSON.stringify(error)}`));
				}
			}
		});
	}

	/**
	 * Execute a single block command
	 */
	private executeBlock(
		printer: any,
		block: {
			type: 'text' | 'barcode' | 'qrcode' | 'image';
			content: string;
			settings: ResolvedBlockSettings;
		},
	): void {
		const { type, content, settings } = block;

		switch (type) {
			case 'text':
				this.executeText(printer, content, settings);
				break;
			case 'barcode':
				this.executeBarcode(printer, content, settings);
				break;
			case 'qrcode':
				// QR code is handled separately (async)
				break;
			case 'image':
				// Image is handled separately (async)
				break;
		}
	}

	/**
	 * Execute text printing
	 */
	private executeText(printer: any, content: string, settings: ResolvedBlockSettings): void {
		// Apply alignment
		printer.align(this.mapAlignment(settings.alignment));

		// Apply styling
		const style: string[] = [];
		if (settings.bold) {
			style.push('B');
		}
		if (settings.underline) {
			style.push('U');
		}
		if (settings.reverseMode) {
			style.push('R');
		}

		if (style.length > 0) {
			printer.style(style.join(''));
		}

		// Apply size
		if (settings.width || settings.height) {
			printer.size(settings.width || 1, settings.height || 1);
		}

		// Apply font
		if (settings.font === 'B') {
			printer.font('B');
		}

		// Print text
		printer.text(content).newLine();

		// Reset to defaults
		printer.align('lt').style('normal').size(1, 1).font('A');
	}

	/**
	 * Execute barcode printing
	 */
	private executeBarcode(printer: any, value: string, settings: ResolvedBlockSettings): void {
		// Apply alignment
		printer.align(this.mapAlignment(settings.alignment));

		// Build barcode options
		const barcodeOpts: Record<string, any> = {};
		if (settings.width && settings.width > 0) {
			barcodeOpts.width = Math.min(5, Math.max(1, settings.width));
		}
		if (settings.height && settings.height > 0) {
			barcodeOpts.height = Math.min(255, Math.max(1, settings.height));
		}
		if (settings.barcodePosition) {
			barcodeOpts.position = this.mapBarcodePosition(settings.barcodePosition);
		}

		// Get barcode format - ensure it's valid
		const format = settings.barcodeFormat || 'CODE39';

		// Print barcode
		printer.barcode(value, format, barcodeOpts).newLine();

		// Reset alignment
		printer.align('lt');
	}

	/**
	 * Map alignment to escpos value
	 */
	private mapAlignment(alignment: string): string {
		switch (alignment) {
			case 'center':
				return 'ct';
			case 'right':
				return 'rt';
			case 'left':
			default:
				return 'lt';
		}
	}

	/**
	 * Map barcode position enum to escpos value
	 */
	private mapBarcodePosition(position?: string): string {
		switch (position) {
			case 'OFF':
				return 'OFF';
			case 'ABV':
				return 'ABV';
			case 'BLW':
				return 'BLW';
			case 'BTH':
				return 'BTH';
			default:
				return 'BLW';
		}
	}
}
