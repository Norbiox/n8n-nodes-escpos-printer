import type {
	ICredentialTestRequest,
	ICredentialType,
	Icon,
	INodeProperties,
} from 'n8n-workflow';

/**
 * Network ESC/POS Printer Credentials
 * Used for printers connected via Ethernet/Network
 */
export class EscposPrinterNetworkApi implements ICredentialType {
	name = 'escposPrinterNetworkApi';

	displayName = 'ESC/POS Printer Network API';

	documentationUrl =
		'https://github.com/n8n-community/n8n-nodes-escpos-printer#network-printer-setup';

	icon: Icon = { light: 'file:../icons/printer.svg', dark: 'file:../icons/printer.dark.svg' };

	properties: INodeProperties[] = [
		{
			displayName: 'IP Address',
			name: 'ipAddress',
			type: 'string',
			placeholder: '192.168.1.100',
			required: true,
			default: '',
			description: 'IP address of the network printer',
		},
		{
			displayName: 'Port',
			name: 'port',
			type: 'number',
			default: 9100,
			required: true,
			description: 'Port number for the printer (default is 9100 for ESC/POS)',
		},
	];

	test: ICredentialTestRequest = {
		request: {
			url: '={{`http://${$credentials.ipAddress}:${$credentials.port}`}}',
			method: 'GET',
		},
	};
}
