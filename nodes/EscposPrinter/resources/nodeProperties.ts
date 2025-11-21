/**
 * Node properties definition for ESC/POS Printer Node
 * Defines all the fields users see in the n8n UI
 */

import type { INodeProperties } from 'n8n-workflow';
import {
	BARCODE_FORMATS,
	BARCODE_POSITIONS,
	CHARACTER_ENCODINGS,
	FONT_OPTIONS,
	TEXT_ALIGNMENTS,
} from '../constants';

/**
 * Printer type selection property
 */
const printerTypeProperty: INodeProperties = {
	displayName: 'Printer Type',
	name: 'printer',
	type: 'options',
	options: [
		{
			name: 'Network',
			value: 'network',
			description: 'Connect to printer via network (IP + Port)',
		},
		{
			name: 'USB',
			value: 'usb',
			description: 'Connect to printer via USB device path',
		},
	],
	default: 'network',
	required: true,
	description: 'Select the printer connection type',
};

/**
 * Content blocks - repeatable collection
 */
const contentBlocksProperty: INodeProperties = {
	displayName: 'Content',
	name: 'contents',
	placeholder: 'Add content blocks',
	type: 'fixedCollection',
	typeOptions: {
		multipleValues: true,
	},
	default: {
		values: [
			{
				type: 'text',
				text: '',
			},
		],
	},
	options: [
		{
			displayName: 'Text Block',
			name: 'values',
			values: [
				{
					displayName: 'Type',
					name: 'type',
					type: 'hidden',
					default: 'text',
				},
				{
					displayName: 'Text Content',
					name: 'text',
					type: 'string',
					typeOptions: {
						rows: 3,
					},
					default: '',
					required: true,
					description: 'The text to print. Supports n8n expressions for dynamic content.',
				},
				{
					displayName: 'Advanced',
					name: 'advancedOptions',
					type: 'collection',
					placeholder: 'Add advanced options',
					default: {},
					options: [
						{
							displayName: 'Alignment',
							name: 'alignment',
							type: 'options',
							options: TEXT_ALIGNMENTS,
							default: 'left',
						},
						{
							displayName: 'Bold',
							name: 'bold',
							type: 'boolean',
							default: false,
							description: 'Whether to make text bold',
						},
						{
							displayName: 'Font',
							name: 'font',
							type: 'options',
							options: FONT_OPTIONS,
							default: 'A',
						},
						{
							displayName: 'Height',
							name: 'height',
							type: 'number',
							default: 1,
							description: 'Text height multiplier (1-8)',
						},
						{
							displayName: 'Line Spacing',
							name: 'lineSpacing',
							type: 'number',
							default: 0,
							description: 'Line spacing in pixels',
						},
						{
							displayName: 'Reverse Mode',
							name: 'reverseMode',
							type: 'boolean',
							default: false,
							description: 'Whether to print white text on black background',
						},
						{
							displayName: 'Underline',
							name: 'underline',
							type: 'boolean',
							default: false,
							description: 'Whether to underline text',
						},
						{
							displayName: 'Width',
							name: 'width',
							type: 'number',
							default: 1,
							description: 'Text width multiplier (1-8)',
						},
					],
				},
			],
		},
		{
			displayName: 'Barcode Block',
			name: 'values',
			values: [
				{
					displayName: 'Type',
					name: 'type',
					type: 'hidden',
					default: 'barcode',
				},
				{
					displayName: 'Barcode Value',
					name: 'value',
					type: 'string',
					default: '',
					description: 'The value to encode in the barcode',
				},
				{
					displayName: 'Barcode Format',
					name: 'format',
					type: 'options',
					options: BARCODE_FORMATS,
					default: 'CODE39',
				},
				{
					displayName: 'Advanced',
					name: 'advancedOptions',
					type: 'collection',
					placeholder: 'Add advanced options',
					default: {},
					options: [
						{
							displayName: 'Alignment',
							name: 'alignment',
							type: 'options',
							options: TEXT_ALIGNMENTS,
							default: 'center',
						},
						{
							displayName: 'Font',
							name: 'font',
							type: 'options',
							options: FONT_OPTIONS,
							default: 'A',
						},
						{
							displayName: 'Height',
							name: 'height',
							type: 'number',
							default: 100,
							description: 'Barcode height (1-255)',
						},
						{
							displayName: 'Include Parity',
							name: 'includeParity',
							type: 'boolean',
							default: true,
							description: 'Whether to calculate parity digit automatically for EAN formats',
						},
						{
							displayName: 'Number Position',
							name: 'position',
							type: 'options',
							options: BARCODE_POSITIONS,
							default: 'BLW',
							description: 'Where to display the barcode number',
						},
						{
							displayName: 'Width',
							name: 'width',
							type: 'number',
							default: 1,
							description: 'Line thickness (1-5)',
						},
					],
				},
			],
		},
		{
			displayName: 'QR Code Block',
			name: 'values',
			values: [
				{
					displayName: 'Type',
					name: 'type',
					type: 'hidden',
					default: 'qrcode',
				},
				{
					displayName: 'QR Code Data',
					name: 'data',
					type: 'string',
					typeOptions: {
						rows: 2,
					},
					default: '',
					description: 'The data to encode in the QR code (URL, text, etc.)',
				},
				{
					displayName: 'Advanced',
					name: 'advancedOptions',
					type: 'collection',
					placeholder: 'Add advanced options',
					default: {},
					options: [
						{
							displayName: 'Alignment',
							name: 'alignment',
							type: 'options',
							options: TEXT_ALIGNMENTS,
							default: 'center',
						},
						{
							displayName: 'Width',
							name: 'width',
							type: 'number',
							default: 1,
							description: 'QR code width',
						},
						{
							displayName: 'Height',
							name: 'height',
							type: 'number',
							default: 1,
							description: 'QR code height',
						},
						{
							displayName: 'Font',
							name: 'font',
							type: 'options',
							options: FONT_OPTIONS,
							default: 'A',
						},
					],
				},
			],
		},
		{
			displayName: 'Image Block',
			name: 'values',
			values: [
				{
					displayName: 'Type',
					name: 'type',
					type: 'hidden',
					default: 'image',
				},
				{
					displayName: 'Image URL/Path',
					name: 'url',
					type: 'string',
					default: '',
					description: 'URL or path to the image file',
					placeholder: 'https://example.com/image.png or /path/to/image.png',
				},
				{
					displayName: 'Advanced',
					name: 'advancedOptions',
					type: 'collection',
					placeholder: 'Add advanced options',
					default: {},
					options: [
						{
							displayName: 'Alignment',
							name: 'alignment',
							type: 'options',
							options: TEXT_ALIGNMENTS,
							default: 'left',
						},
						{
							displayName: 'Width',
							name: 'width',
							type: 'number',
							default: 1,
							description: 'Image width',
						},
						{
							displayName: 'Height',
							name: 'height',
							type: 'number',
							default: 1,
							description: 'Image height',
						},
						{
							displayName: 'Font',
							name: 'font',
							type: 'options',
							options: FONT_OPTIONS,
							default: 'A',
						},
					],
				},
			],
		},
	],
};

/**
 * Encoding property (common)
 */
const encodingProperty: INodeProperties = {
	displayName: 'Encoding',
	name: 'encoding',
	type: 'options',
	options: CHARACTER_ENCODINGS,
	default: 'UTF8',
	description: 'Character encoding for the printer',
};

/**
 * Cut paper property (common)
 */
const cutPaperProperty: INodeProperties = {
	displayName: 'Cut Paper After Printing',
	name: 'cutPaper',
	type: 'boolean',
	default: true,
	description: 'Whether to cut the paper after all content is printed',
};

/**
 * Advanced settings section
 */
const advancedSettingsSection: INodeProperties = {
	displayName: 'Advanced Settings',
	name: 'advancedSettings',
	type: 'collection',
	placeholder: 'Add advanced settings',
	default: {},
	options: [
		{
			displayName: 'Global Alignment',
			name: 'globalAlignment',
			type: 'options',
			options: TEXT_ALIGNMENTS,
			default: 'left',
			description: 'Default text alignment for all text blocks',
		},
		{
			displayName: 'Global Bold',
			name: 'globalBold',
			type: 'boolean',
			default: false,
			description: 'Whether to make all text bold by default',
		},
		{
			displayName: 'Global Font',
			name: 'globalFont',
			type: 'options',
			options: FONT_OPTIONS,
			default: 'A',
			description: 'Default font for all text blocks',
		},
		{
			displayName: 'Global Height',
			name: 'globalHeight',
			type: 'number',
			default: 1,
			description: 'Text height multiplier for all text blocks',
		},
		{
			displayName: 'Global Line Spacing',
			name: 'globalLineSpacing',
			type: 'number',
			default: 0,
			description: 'Line spacing for all text blocks',
		},
		{
			displayName: 'Global Reverse Mode',
			name: 'globalReverseMode',
			type: 'boolean',
			default: false,
			description: 'Whether to apply reverse mode to all text blocks',
		},
		{
			displayName: 'Global Underline',
			name: 'globalUnderline',
			type: 'boolean',
			default: false,
			description: 'Whether to underline all text by default',
		},
		{
			displayName: 'Global Width',
			name: 'globalWidth',
			type: 'number',
			default: 1,
			description: 'Text width multiplier for all text blocks',
		},
	],
};

/**
 * All node properties
 */
export const nodeProperties: INodeProperties[] = [
	printerTypeProperty,
	contentBlocksProperty,
	encodingProperty,
	cutPaperProperty,
	advancedSettingsSection,
];
