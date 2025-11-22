/**
 * Type definitions for ESC/POS Printer Node
 */

/**
 * Printer connection type (Network or USB)
 */
export type PrinterConnectionType = 'network' | 'usb';

/**
 * Text alignment options
 */
export type TextAlignment = 'left' | 'center' | 'right';

/**
 * Font options
 */
export type FontOption = 'A' | 'B';

/**
 * Barcode format types
 */
export type BarcodeFormat = 'UPC-A' | 'UPC-E' | 'EAN13' | 'EAN8' | 'CODE39' | 'ITF' | 'NW7';

/**
 * Barcode number position
 */
export type BarcodePosition = 'OFF' | 'ABV' | 'BLW' | 'BTH';

/**
 * Character encoding options
 */
export type CharacterEncoding =
	| 'UTF8'
	| 'GB18030'
	| 'cp857'
	| 'ASCII'
	| 'ISO-8859-1'
	| 'SHIFT_JIS'
	| 'EUC-JP';

/**
 * Content block type
 */
export type ContentBlockType = 'text' | 'barcode' | 'qrcode' | 'image' | 'line';

/**
 * Base content block with common properties
 */
export interface BaseContentBlock {
	type: ContentBlockType;
	description?: string;
}

/**
 * Text content block
 */
export interface TextContentBlock extends BaseContentBlock {
	type: 'text';
	text: string;
	// Advanced settings (override global)
	alignment?: TextAlignment;
	bold?: boolean;
	underline?: boolean;
	width?: number;
	height?: number;
	lineSpacing?: number;
	reverseMode?: boolean;
	font?: FontOption;
}

/**
 * Barcode content block
 */
export interface BarcodeContentBlock extends BaseContentBlock {
	type: 'barcode';
	value: string;
	format: BarcodeFormat;
	// Advanced settings (override global)
	alignment?: TextAlignment;
	width?: number; // 1-5
	height?: number; // 1-255
	position?: BarcodePosition;
	includeParity?: boolean;
	font?: FontOption;
}

/**
 * QR Code content block
 */
export interface QRCodeContentBlock extends BaseContentBlock {
	type: 'qrcode';
	data: string;
	// Advanced settings (override global)
	alignment?: TextAlignment;
	width?: number;
	height?: number;
	font?: FontOption;
}

/**
 * Image content block
 */
export interface ImageContentBlock extends BaseContentBlock {
	type: 'image';
	url: string;
	// Advanced settings (override global)
	alignment?: TextAlignment;
	width?: number;
	height?: number;
	font?: FontOption;
}

/**
 * Horizontal line content block
 */
export interface LineContentBlock extends BaseContentBlock {
	type: 'line';
}

/**
 * Union type for all content blocks
 */
export type ContentBlock = TextContentBlock | BarcodeContentBlock | QRCodeContentBlock | ImageContentBlock | LineContentBlock;

/**
 * Global formatting settings
 */
export interface GlobalFormattingSettings {
	alignment: TextAlignment;
	bold: boolean;
	underline: boolean;
	width: number;
	height: number;
	lineSpacing: number;
	reverseMode: boolean;
	font: FontOption;
}

/**
 * Node input parameters
 */
export interface NodeInputParams {
	printer: PrinterConnectionType;
	encoding: CharacterEncoding;
	contents: ContentBlock[];
	cutPaper: boolean;
	// Global formatting settings
	globalAlignment: TextAlignment;
	globalBold: boolean;
	globalUnderline: boolean;
	globalWidth: number;
	globalHeight: number;
	globalLineSpacing: number;
	globalReverseMode: boolean;
	globalFont: FontOption;
}

/**
 * Resolved settings for a content block (after merging global + block-specific)
 */
export interface ResolvedBlockSettings {
	type: ContentBlockType;
	// Text block specific
	text?: string;
	// Barcode block specific
	barcodeValue?: string;
	barcodeFormat?: BarcodeFormat;
	barcodePosition?: BarcodePosition;
	includeParity?: boolean;
	// QR block specific
	qrData?: string;
	// Image block specific
	imageUrl?: string;
	// Common formatting
	alignment: TextAlignment;
	bold: boolean;
	underline: boolean;
	width: number;
	height: number;
	lineSpacing: number;
	reverseMode: boolean;
	font: FontOption;
}

/**
 * Printer connection credentials
 */
export interface PrinterCredentials {
	type: PrinterConnectionType;
	// Network printer
	ipAddress?: string;
	port?: number;
	// USB printer
	devicePath?: string;
}

/**
 * Print job result
 */
export interface PrintJobResult {
	success: boolean;
	blocksPrinted: number;
	paperCut: boolean;
	timestamp: string;
	message: string;
}
