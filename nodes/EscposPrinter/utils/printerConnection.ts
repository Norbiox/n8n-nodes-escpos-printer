/**
 * Printer connection utilities
 * Handles network and USB printer connections
 */

import type { PrinterCredentials, PrinterConnectionType } from '../types';

/**
 * Validates printer credentials based on connection type
 */
export function validatePrinterCredentials(credentials: PrinterCredentials): void {
	if (!credentials.type) {
		throw new Error('Printer connection type must be specified');
	}

	if (credentials.type === 'network') {
		if (!credentials.ipAddress) {
			throw new Error('IP address is required for network printer');
		}

		if (!credentials.port || credentials.port < 1 || credentials.port > 65535) {
			throw new Error('Valid port number is required for network printer (1-65535)');
		}
	} else if (credentials.type === 'usb') {
		if (!credentials.devicePath) {
			throw new Error('Device path is required for USB printer');
		}
	} else {
		throw new Error(`Unknown printer connection type: ${credentials.type}`);
	}
}

/**
 * Format printer credentials for display/logging
 */
export function formatPrinterCredentials(credentials: PrinterCredentials): string {
	if (credentials.type === 'network') {
		return `Network (${credentials.ipAddress}:${credentials.port})`;
	} else if (credentials.type === 'usb') {
		return `USB (${credentials.devicePath})`;
	}
	return 'Unknown printer';
}

/**
 * Printer connection options for network or USB
 */
interface NetworkConnectionOptions {
	host: string | undefined;
	port: number;
}

interface USBConnectionOptions {
	path: string | undefined;
}

type PrinterConnectionOptions = NetworkConnectionOptions | USBConnectionOptions;

/**
 * Create printer connection options based on credentials
 * This will be used to initialize the escpos library
 */
export function createPrinterOptions(credentials: PrinterCredentials): PrinterConnectionOptions {
	validatePrinterCredentials(credentials);

	if (credentials.type === 'network') {
		return {
			host: credentials.ipAddress,
			port: credentials.port || 9100,
		};
	} else if (credentials.type === 'usb') {
		return {
			path: credentials.devicePath,
		};
	}

	throw new Error('Invalid printer credentials');
}

/**
 * Determine adapter type for escpos based on connection type
 */
export function getEscposAdapterType(
	connectionType: PrinterConnectionType,
): 'network' | 'usb' | 'serial' {
	if (connectionType === 'network') {
		return 'network';
	} else if (connectionType === 'usb') {
		return 'usb';
	}

	throw new Error(`Unknown connection type: ${connectionType}`);
}
