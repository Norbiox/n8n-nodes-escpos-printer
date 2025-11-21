#!/usr/bin/env node

/**
 * Local Test Script for ESC/POS Printer
 * Run this to test the printer without n8n
 *
 * Usage:
 *   Network: node test-printer.js --network --ip 192.168.1.100 --port 9100
 *   USB:     node test-printer.js --usb --path /dev/ttyUSB0
 */

const path = require('path');

// Parse command line arguments
const args = process.argv.slice(2);
let connectionType = 'network';
let ip = '192.168.1.100';
let port = 9100;
let devicePath = '/dev/ttyUSB0';

for (let i = 0; i < args.length; i++) {
	if (args[i] === '--network') {
		connectionType = 'network';
	} else if (args[i] === '--usb') {
		connectionType = 'usb';
	} else if (args[i] === '--ip') {
		ip = args[++i];
	} else if (args[i] === '--port') {
		port = parseInt(args[++i], 10);
	} else if (args[i] === '--path') {
		devicePath = args[++i];
	}
}

// Import escpos
const escpos = require('escpos');

console.log('🖨️  ESC/POS Printer Test Script');
console.log('================================\n');

console.log(`Connection Type: ${connectionType.toUpperCase()}`);
if (connectionType === 'network') {
	console.log(`IP Address: ${ip}`);
	console.log(`Port: ${port}`);
} else {
	console.log(`Device Path: ${devicePath}`);
}
console.log('\n');

// Create device
let device;
if (connectionType === 'network') {
	device = new escpos.Network(ip, port);
} else {
	device = new escpos.USB(devicePath);
}

console.log('Opening printer connection...');

// Open connection and run tests
device.open((err) => {
	if (err) {
		console.error('❌ Error opening printer:', err.message);
		process.exit(1);
	}

	console.log('✅ Connected to printer\n');

	const printer = new escpos.Printer(device);

	// Test 1: Simple text
	console.log('Test 1: Printing simple text...');
	printer
		.align('ct')
		.style('B')
		.size(1, 1)
		.text('ESC/POS Printer Test')
		.text('Test Script')
		.style('normal')
		.align('lt');

	// Test 2: Multiple text blocks with different alignments
	console.log('Test 2: Printing text with different alignments...');
	printer
		.align('lt')
		.text('Left Aligned')
		.align('ct')
		.text('Center Aligned')
		.align('rt')
		.text('Right Aligned')
		.align('lt');

	// Test 3: Text with styling
	console.log('Test 3: Printing styled text...');
	printer
		.text('Normal Text')
		.style('B')
		.text('Bold Text')
		.style('U')
		.text('Underlined Text')
		.style('BU')
		.text('Bold + Underlined')
		.style('normal')
		.text('Back to Normal');

	// Test 4: Text with sizes
	console.log('Test 4: Printing text with different sizes...');
	printer.align('ct');
	printer.size(1, 1).text('Size 1x1');
	printer.size(2, 2).text('Size 2x2');
	printer.size(1, 1).align('lt');

	// Test 5: Barcode
	console.log('Test 5: Printing barcode...');
	printer.align('ct');
	printer.barcode('123456789', 'CODE39', { width: 2, height: 50 });
	printer.align('lt').newLine();

	// Test 6: QR Code
	console.log('Test 6: Printing QR code...');
	printer.align('ct');
	printer.qrimage('https://github.com/song940/node-escpos', (qrErr) => {
		if (qrErr) {
			console.error('⚠️  QR code error:', qrErr.message);
		} else {
			console.log('✅ QR code printed');
		}
		printer.align('lt').newLine();

		// Test 7: Line separator
		console.log('Test 7: Printing line separator...');
		printer.drawLine().newLine();

		// Test 8: Table (if supported)
		console.log('Test 8: Printing table...');
		printer.table(['Item', 'Price', 'Qty']).table(['Apple', '$1.00', '5']).table(['Orange', '$0.50', '3']);

		// Final: Cut paper
		console.log('Test 9: Cutting paper...');
		printer.newLine().newLine();
		printer.text('--- End of Test ---');
		printer.newLine();
		printer.cut();

		// Close printer
		printer.close();
		device.close((closeErr) => {
			if (closeErr) {
				console.error('⚠️  Error closing printer:', closeErr.message);
			} else {
				console.log('✅ Printer connection closed');
			}

			console.log('\n✅ All tests completed!');
			console.log('Check your printer for the output.');
			process.exit(0);
		});
	});
});

// Error handling
device.on('error', (err) => {
	console.error('❌ Device error:', err.message);
	process.exit(1);
});

// Timeout after 30 seconds
setTimeout(() => {
	console.error('❌ Test timed out (30 seconds)');
	process.exit(1);
}, 30000);
