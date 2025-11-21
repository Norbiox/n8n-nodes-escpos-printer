/**
 * Block processor utilities
 * Handles processing of individual content blocks and escpos command generation
 */

import type { ResolvedBlockSettings } from '../types';

/**
 * Represents a content block that has been processed and is ready to be printed
 */
export interface ProcessedBlock {
	type: string;
	commands: string[];
	description: string;
}

/**
 * Process a resolved block and generate escpos commands
 */
export function processBlock(settings: ResolvedBlockSettings): ProcessedBlock {
	switch (settings.type) {
		case 'text':
			return processTextBlock(settings);
		case 'barcode':
			return processBarcodeBlock(settings);
		case 'qrcode':
			return processQRBlock(settings);
		case 'image':
			return processImageBlock(settings);
		default:
			throw new Error(`Unknown block type: ${settings.type}`);
	}
}

/**
 * Process a text block
 */
function processTextBlock(settings: ResolvedBlockSettings): ProcessedBlock {
	const commands: string[] = [];

	// Set alignment
	if (settings.alignment === 'center') {
		commands.push('ALIGN_CENTER');
	} else if (settings.alignment === 'right') {
		commands.push('ALIGN_RIGHT');
	} else {
		commands.push('ALIGN_LEFT');
	}

	// Set text properties
	if (settings.bold) {
		commands.push('BOLD_ON');
	}

	if (settings.underline) {
		commands.push('UNDERLINE_ON');
	}

	if (settings.reverseMode) {
		commands.push('REVERSE_ON');
	}

	// Set size
	if (settings.width || settings.height) {
		commands.push(`SIZE_${settings.width}_${settings.height}`);
	}

	// Set font
	if (settings.font === 'B') {
		commands.push('FONT_B');
	} else {
		commands.push('FONT_A');
	}

	// Print text
	commands.push(`TEXT_${settings.text}`);

	// Reset properties
	if (settings.bold) {
		commands.push('BOLD_OFF');
	}
	if (settings.underline) {
		commands.push('UNDERLINE_OFF');
	}
	if (settings.reverseMode) {
		commands.push('REVERSE_OFF');
	}

	// Line break
	commands.push('NEWLINE');

	return {
		type: 'text',
		commands,
		description: `Text: "${settings.text}"`,
	};
}

/**
 * Process a barcode block
 */
function processBarcodeBlock(settings: ResolvedBlockSettings): ProcessedBlock {
	const commands: string[] = [];

	// Set alignment
	if (settings.alignment === 'center') {
		commands.push('ALIGN_CENTER');
	} else if (settings.alignment === 'right') {
		commands.push('ALIGN_RIGHT');
	} else {
		commands.push('ALIGN_LEFT');
	}

	// Set font
	if (settings.font === 'B') {
		commands.push('FONT_B');
	}

	// Barcode command
	commands.push(
		`BARCODE_${settings.barcodeFormat}_${settings.barcodeValue}_W${settings.width}_H${settings.height}_P${settings.barcodePosition}`,
	);

	if (settings.includeParity) {
		commands.push('BARCODE_PARITY_ON');
	}

	// Line break
	commands.push('NEWLINE');

	return {
		type: 'barcode',
		commands,
		description: `Barcode (${settings.barcodeFormat}): ${settings.barcodeValue}`,
	};
}

/**
 * Process a QR code block
 */
function processQRBlock(settings: ResolvedBlockSettings): ProcessedBlock {
	const commands: string[] = [];

	// Set alignment
	if (settings.alignment === 'center') {
		commands.push('ALIGN_CENTER');
	} else if (settings.alignment === 'right') {
		commands.push('ALIGN_RIGHT');
	} else {
		commands.push('ALIGN_LEFT');
	}

	// QR code command
	commands.push(`QRCODE_${settings.qrData}_S${settings.width}_H${settings.height}`);

	// Line break
	commands.push('NEWLINE');

	return {
		type: 'qrcode',
		commands,
		description: `QR Code: ${settings.qrData}`,
	};
}

/**
 * Process an image block
 */
function processImageBlock(settings: ResolvedBlockSettings): ProcessedBlock {
	const commands: string[] = [];

	// Set alignment
	if (settings.alignment === 'center') {
		commands.push('ALIGN_CENTER');
	} else if (settings.alignment === 'right') {
		commands.push('ALIGN_RIGHT');
	} else {
		commands.push('ALIGN_LEFT');
	}

	// Image command
	commands.push(`IMAGE_${settings.imageUrl}_W${settings.width}_H${settings.height}`);

	// Line break
	commands.push('NEWLINE');

	return {
		type: 'image',
		commands,
		description: `Image: ${settings.imageUrl}`,
	};
}

/**
 * Generate cut paper command
 */
export function generateCutCommand(): ProcessedBlock {
	return {
		type: 'cut',
		commands: ['CUT_PAPER'],
		description: 'Cut paper',
	};
}

/**
 * Generate close connection command
 */
export function generateCloseCommand(): ProcessedBlock {
	return {
		type: 'close',
		commands: ['CLOSE_CONNECTION'],
		description: 'Close printer connection',
	};
}
