import type {
	ICredentialTestRequest,
	ICredentialType,
	Icon,
	INodeProperties,
} from 'n8n-workflow';

/**
 * USB ESC/POS Printer Credentials
 * Used for printers connected via USB to the machine running n8n
 */
export class EscposPrinterUSBApi implements ICredentialType {
	name = 'escposPrinterUSBApi';

	displayName = 'ESC/POS Printer USB API';

	documentationUrl =
		'https://github.com/n8n-community/n8n-nodes-escpos-printer#usb-printer-setup';

	icon: Icon = { light: 'file:../icons/printer.svg', dark: 'file:../icons/printer.dark.svg' };

	properties: INodeProperties[] = [
		{
			displayName: 'Device Path',
			name: 'devicePath',
			type: 'string',
			placeholder: 'Examples: /dev/usb/lp0, /dev/ttyUSB0, COM3',
			required: true,
			default: '',
			description: 'Path to the USB printer device',
			hint: 'Linux: /dev/usb/lp0 or /dev/ttyUSB0, macOS: /dev/tty.usbmodem*, Windows: COM3 (etc)',
		},
	];

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'http://localhost',
			url: '/',
			method: 'GET',
		},
	};
}
