/**
 * Constants and default values for ESC/POS Printer Node
 */

import type {
	BarcodeFormat,
	BarcodePosition,
	CharacterEncoding,
	FontOption,
	TextAlignment,
} from './types';

/**
 * Barcode format options
 */
export const BARCODE_FORMATS: Array<{ name: string; value: BarcodeFormat }> = [
	{ name: 'UPC-A', value: 'UPC-A' },
	{ name: 'UPC-E', value: 'UPC-E' },
	{ name: 'EAN13', value: 'EAN13' },
	{ name: 'EAN8', value: 'EAN8' },
	{ name: 'CODE39', value: 'CODE39' },
	{ name: 'ITF', value: 'ITF' },
	{ name: 'NW7', value: 'NW7' },
];

/**
 * Barcode number position options
 */
export const BARCODE_POSITIONS: Array<{ name: string; value: BarcodePosition }> = [
	{ name: 'Off - No Number Display', value: 'OFF' },
	{ name: 'Above - Display Above Barcode', value: 'ABV' },
	{ name: 'Below - Display Below Barcode', value: 'BLW' },
	{ name: 'Both - Display Above and Below', value: 'BTH' },
];

/**
 * Text alignment options
 */
export const TEXT_ALIGNMENTS: Array<{ name: string; value: TextAlignment }> = [
	{ name: 'Left', value: 'left' },
	{ name: 'Center', value: 'center' },
	{ name: 'Right', value: 'right' },
];

/**
 * Font options
 */
export const FONT_OPTIONS: Array<{ name: string; value: FontOption }> = [
	{ name: 'Font A', value: 'A' },
	{ name: 'Font B', value: 'B' },
];

/**
 * Character encoding options
 */
export const CHARACTER_ENCODINGS: Array<{ name: string; value: CharacterEncoding }> = [
	{ name: 'UTF-8', value: 'UTF8' },
	{ name: 'GB18030 (Chinese)', value: 'GB18030' },
	{ name: 'CP857 (Turkish)', value: 'cp857' },
	{ name: 'ASCII', value: 'ASCII' },
	{ name: 'ISO-8859-1 (Latin-1)', value: 'ISO-8859-1' },
	{ name: 'Shift JIS (Japanese)', value: 'SHIFT_JIS' },
	{ name: 'EUC-JP (Japanese)', value: 'EUC-JP' },
];

/**
 * Content block types
 */
export const CONTENT_BLOCK_TYPES = [
	{ name: 'Text', value: 'text' },
	{ name: 'Barcode', value: 'barcode' },
	{ name: 'QR Code', value: 'qrcode' },
	{ name: 'Image', value: 'image' },
];

/**
 * Default global formatting settings
 */
export const DEFAULT_GLOBAL_SETTINGS = {
	alignment: 'left' as TextAlignment,
	bold: false,
	underline: false,
	width: 1,
	height: 1,
	lineSpacing: 0,
	reverseMode: false,
	font: 'A' as FontOption,
};

/**
 * Default barcode-specific settings
 */
export const DEFAULT_BARCODE_SETTINGS = {
	alignment: 'center' as TextAlignment,
	width: 1,
	height: 100,
	position: 'OFF' as BarcodePosition,
	includeParity: true,
	font: 'A' as FontOption,
};

/**
 * Default QR code settings
 */
export const DEFAULT_QR_SETTINGS = {
	alignment: 'center' as TextAlignment,
	width: 1,
	height: 1,
	font: 'A' as FontOption,
};

/**
 * Default image settings
 */
export const DEFAULT_IMAGE_SETTINGS = {
	alignment: 'left' as TextAlignment,
	width: 1,
	height: 1,
	font: 'A' as FontOption,
};

/**
 * Default node settings
 */
export const DEFAULT_NODE_SETTINGS = {
	encoding: 'UTF8' as CharacterEncoding,
	cutPaper: true,
	printerType: 'network' as const,
};

/**
 * Validation rules
 */
export const VALIDATION = {
	barcode: {
		width: { min: 1, max: 5 },
		height: { min: 1, max: 255 },
		ean13: { maxLength: 12 },
		ean8: { maxLength: 7 },
	},
	text: {
		width: { min: 1, max: 8 },
		height: { min: 1, max: 8 },
	},
	image: {
		width: { min: 1, max: 512 },
		height: { min: 1, max: 512 },
	},
};

/**
 * ESC/POS command codes
 */
export const ESCPOS_COMMANDS = {
	// Text alignment
	ALIGN_LEFT: '\u001b\u0061\u0000',
	ALIGN_CENTER: '\u001b\u0061\u0001',
	ALIGN_RIGHT: '\u001b\u0061\u0002',

	// Text formatting
	BOLD_ON: '\u001b\u0045\u0001',
	BOLD_OFF: '\u001b\u0045\u0000',
	UNDERLINE_ON: '\u001b\u002d\u0001',
	UNDERLINE_OFF: '\u001b\u002d\u0000',
	REVERSE_ON: '\u001b\u0042\u0001',
	REVERSE_OFF: '\u001b\u0042\u0000',

	// Line spacing
	LINE_SPACING_DEFAULT: '\u001b\u0033\u0000',

	// Font selection
	FONT_A: '\u001b\u004d\u0000',
	FONT_B: '\u001b\u004d\u0001',

	// Paper operations
	CUT_PAPER: '\u001d\u0056\u0000',

	// Device operations
	RESET: '\u001b\u0040',
};
