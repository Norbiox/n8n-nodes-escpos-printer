/**
 * Content block validation utilities
 */

import type {
	BarcodeContentBlock,
	ContentBlock,
	ImageContentBlock,
	LineContentBlock,
	QRCodeContentBlock,
	TextContentBlock,
} from '../types';
import { BARCODE_FORMATS, VALIDATION } from '../constants';

/**
 * Validates a content block
 */
export function validateContentBlock(block: ContentBlock): void {
	if (!block || typeof block !== 'object') {
		throw new Error('Content block must be an object');
	}

	if (!block.type) {
		throw new Error('Content block must have a type');
	}

	switch (block.type) {
		case 'text':
			validateTextBlock(block as TextContentBlock);
			break;
		case 'barcode':
			validateBarcodeBlock(block as BarcodeContentBlock);
			break;
		case 'qrcode':
			validateQRCodeBlock(block as QRCodeContentBlock);
			break;
		case 'image':
			validateImageBlock(block as ImageContentBlock);
			break;
		case 'line':
			// Line blocks have no required validation
			break;
		default:
			throw new Error(`Unknown content block type: ${(block as unknown as ContentBlock).type}`);
	}
}

/**
 * Validate text content block
 */
function validateTextBlock(block: TextContentBlock): void {
	if (!block.text) {
		throw new Error('Text block must have content (text property)');
	}

	if (typeof block.text !== 'string') {
		throw new Error('Text block content must be a string');
	}

	if (block.width !== undefined) {
		validateWidth(block.width, 'text');
	}

	if (block.height !== undefined) {
		validateHeight(block.height, 'text');
	}
}

/**
 * Validate barcode content block
 */
function validateBarcodeBlock(block: BarcodeContentBlock): void {
	if (!block.value) {
		throw new Error('Barcode block must have a value');
	}

	if (typeof block.value !== 'string') {
		throw new Error('Barcode value must be a string');
	}

	if (!block.format) {
		throw new Error('Barcode block must have a format');
	}

	const validFormats = BARCODE_FORMATS.map((f) => f.value);
	if (!validFormats.includes(block.format)) {
		throw new Error(`Invalid barcode format: ${block.format}. Valid formats: ${validFormats.join(', ')}`);
	}

	// Format-specific validation
	if (block.format === 'EAN13') {
		if (block.value.length > VALIDATION.barcode.ean13.maxLength) {
			throw new Error(
				`EAN13 barcode value too long. Maximum ${VALIDATION.barcode.ean13.maxLength} characters`,
			);
		}
	}

	if (block.format === 'EAN8') {
		if (block.value.length > VALIDATION.barcode.ean8.maxLength) {
			throw new Error(
				`EAN8 barcode value too long. Maximum ${VALIDATION.barcode.ean8.maxLength} characters`,
			);
		}
	}

	if (block.width !== undefined) {
		validateBarcodeWidth(block.width);
	}

	if (block.height !== undefined) {
		validateBarcodeHeight(block.height);
	}
}

/**
 * Validate QR code content block
 */
function validateQRCodeBlock(block: QRCodeContentBlock): void {
	if (!block.data) {
		throw new Error('QR code block must have data');
	}

	if (typeof block.data !== 'string') {
		throw new Error('QR code data must be a string');
	}

	if (block.width !== undefined) {
		validateWidth(block.width, 'qrcode');
	}

	if (block.height !== undefined) {
		validateHeight(block.height, 'qrcode');
	}
}

/**
 * Validate image content block
 */
function validateImageBlock(block: ImageContentBlock): void {
	if (!block.url) {
		throw new Error('Image block must have a URL or path');
	}

	if (typeof block.url !== 'string') {
		throw new Error('Image URL must be a string');
	}

	if (block.width !== undefined) {
		validateImageWidth(block.width);
	}

	if (block.height !== undefined) {
		validateImageHeight(block.height);
	}
}

/**
 * Validate width for text/QR
 */
function validateWidth(width: number, blockType: string): void {
	const rule = VALIDATION[blockType as keyof typeof VALIDATION]?.width;
	if (rule) {
		if (width < rule.min || width > rule.max) {
			throw new Error(
				`${blockType} width must be between ${rule.min} and ${rule.max}, got ${width}`,
			);
		}
	}
}

/**
 * Validate height for text/QR
 */
function validateHeight(height: number, blockType: string): void {
	const rule = VALIDATION[blockType as keyof typeof VALIDATION]?.height;
	if (rule) {
		if (height < rule.min || height > rule.max) {
			throw new Error(
				`${blockType} height must be between ${rule.min} and ${rule.max}, got ${height}`,
			);
		}
	}
}

/**
 * Validate barcode width (1-5)
 */
function validateBarcodeWidth(width: number): void {
	if (width < VALIDATION.barcode.width.min || width > VALIDATION.barcode.width.max) {
		throw new Error(
			`Barcode width must be between ${VALIDATION.barcode.width.min} and ${VALIDATION.barcode.width.max}, got ${width}`,
		);
	}
}

/**
 * Validate barcode height (1-255)
 */
function validateBarcodeHeight(height: number): void {
	if (height < VALIDATION.barcode.height.min || height > VALIDATION.barcode.height.max) {
		throw new Error(
			`Barcode height must be between ${VALIDATION.barcode.height.min} and ${VALIDATION.barcode.height.max}, got ${height}`,
		);
	}
}

/**
 * Validate image width
 */
function validateImageWidth(width: number): void {
	if (width < VALIDATION.image.width.min || width > VALIDATION.image.width.max) {
		throw new Error(
			`Image width must be between ${VALIDATION.image.width.min} and ${VALIDATION.image.width.max}, got ${width}`,
		);
	}
}

/**
 * Validate image height
 */
function validateImageHeight(height: number): void {
	if (height < VALIDATION.image.height.min || height > VALIDATION.image.height.max) {
		throw new Error(
			`Image height must be between ${VALIDATION.image.height.min} and ${VALIDATION.image.height.max}, got ${height}`,
		);
	}
}
