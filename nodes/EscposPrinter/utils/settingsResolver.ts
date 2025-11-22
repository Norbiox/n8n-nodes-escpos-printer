/**
 * Settings resolution utilities
 * Handles merging global settings with per-block overrides
 */

import type {
	BarcodeContentBlock,
	ContentBlock,
	FontOption,
	GlobalFormattingSettings,
	ImageContentBlock,
	LineContentBlock,
	QRCodeContentBlock,
	ResolvedBlockSettings,
	TextAlignment,
	TextContentBlock,
} from '../types';
import {
	DEFAULT_BARCODE_SETTINGS,
	DEFAULT_IMAGE_SETTINGS,
	DEFAULT_QR_SETTINGS,
} from '../constants';

/**
 * Resolve settings for a single content block
 * Merges global settings with block-specific overrides
 */
export function resolveBlockSettings(
	block: ContentBlock,
	globalSettings: GlobalFormattingSettings,
): ResolvedBlockSettings {
	const baseSettings: ResolvedBlockSettings = {
		type: block.type,
		alignment: globalSettings.alignment,
		bold: globalSettings.bold,
		underline: globalSettings.underline,
		width: globalSettings.width,
		height: globalSettings.height,
		lineSpacing: globalSettings.lineSpacing,
		reverseMode: globalSettings.reverseMode,
		font: globalSettings.font,
	};

	switch (block.type) {
		case 'text': {
			const textBlock = block as TextContentBlock;
			return {
				...baseSettings,
				text: textBlock.text,
				// Override with block-specific values
				alignment: textBlock.alignment ?? globalSettings.alignment,
				bold: textBlock.bold ?? globalSettings.bold,
				underline: textBlock.underline ?? globalSettings.underline,
				width: textBlock.width ?? globalSettings.width,
				height: textBlock.height ?? globalSettings.height,
				lineSpacing: textBlock.lineSpacing ?? globalSettings.lineSpacing,
				reverseMode: textBlock.reverseMode ?? globalSettings.reverseMode,
				font: textBlock.font ?? globalSettings.font,
			};
		}

		case 'barcode': {
			const barcodeBlock = block as BarcodeContentBlock;
			return {
				...baseSettings,
				barcodeValue: barcodeBlock.value,
				barcodeFormat: barcodeBlock.format,
				// Override with block-specific values, use barcode defaults for alignment
				alignment: barcodeBlock.alignment ?? DEFAULT_BARCODE_SETTINGS.alignment,
				width: barcodeBlock.width ?? DEFAULT_BARCODE_SETTINGS.width,
				height: barcodeBlock.height ?? DEFAULT_BARCODE_SETTINGS.height,
				barcodePosition: barcodeBlock.position ?? DEFAULT_BARCODE_SETTINGS.position,
				includeParity: barcodeBlock.includeParity ?? DEFAULT_BARCODE_SETTINGS.includeParity,
				font: barcodeBlock.font ?? DEFAULT_BARCODE_SETTINGS.font,
				// Barcode doesn't use bold, underline, lineSpacing, reverseMode
				bold: false,
				underline: false,
				lineSpacing: 0,
				reverseMode: false,
			};
		}

		case 'qrcode': {
			const qrBlock = block as QRCodeContentBlock;
			return {
				...baseSettings,
				qrData: qrBlock.data,
				// Override with block-specific values, use QR defaults for alignment
				alignment: qrBlock.alignment ?? DEFAULT_QR_SETTINGS.alignment,
				width: qrBlock.width ?? DEFAULT_QR_SETTINGS.width,
				height: qrBlock.height ?? DEFAULT_QR_SETTINGS.height,
				font: qrBlock.font ?? DEFAULT_QR_SETTINGS.font,
				// QR doesn't use bold, underline, lineSpacing, reverseMode
				bold: false,
				underline: false,
				lineSpacing: 0,
				reverseMode: false,
			};
		}

		case 'image': {
			const imageBlock = block as ImageContentBlock;
			return {
				...baseSettings,
				imageUrl: imageBlock.url,
				// Override with block-specific values
				alignment: imageBlock.alignment ?? DEFAULT_IMAGE_SETTINGS.alignment,
				width: imageBlock.width ?? DEFAULT_IMAGE_SETTINGS.width,
				height: imageBlock.height ?? DEFAULT_IMAGE_SETTINGS.height,
				font: imageBlock.font ?? DEFAULT_IMAGE_SETTINGS.font,
				// Image doesn't use bold, underline, lineSpacing, reverseMode
				bold: false,
				underline: false,
				lineSpacing: 0,
				reverseMode: false,
			};
		}

		case 'line': {
			return {
				...baseSettings,
				// Line doesn't use bold, underline, lineSpacing, reverseMode
				bold: false,
				underline: false,
				lineSpacing: 0,
				reverseMode: false,
			};
		}

		default:
			throw new Error(`Unknown content block type: ${(block as unknown as ContentBlock).type}`);
	}
}

/**
 * Create global formatting settings object from node parameters
 */
export function createGlobalSettings(params: {
	alignment: string;
	bold: boolean;
	underline: boolean;
	width: number;
	height: number;
	lineSpacing: number;
	reverseMode: boolean;
	font: string;
}): GlobalFormattingSettings {
	return {
		alignment: (params.alignment || 'left') as TextAlignment,
		bold: params.bold || false,
		underline: params.underline || false,
		width: params.width || 1,
		height: params.height || 1,
		lineSpacing: params.lineSpacing || 0,
		reverseMode: params.reverseMode || false,
		font: (params.font || 'A') as FontOption,
	};
}
