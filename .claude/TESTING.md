# Testing the ESC/POS Printer Integration

## Local Test Script

Use `test-printer.js` to test the printer without n8n. This script will execute a comprehensive test of all printer features.

### Prerequisites

1. Make sure the printer is powered on and connected
2. For network printers: Know the IP address and port (usually 9100)
3. For USB printers: Know the device path

### Usage

#### Network Printer

```bash
cd /home/norbert/Dev/n8n-nodes-escpos-printer

# Test with default IP (192.168.1.100) and port (9100)
node .claude/test-printer.js --network

# Test with custom IP and port
node .claude/test-printer.js --network --ip 192.168.1.50 --port 9100

# Test with custom IP only (uses default port 9100)
node .claude/test-printer.js --network --ip 192.168.1.100
```

#### USB Printer

```bash
cd /home/norbert/Dev/n8n-nodes-escpos-printer

# Test with default USB path (/dev/ttyUSB0)
node .claude/test-printer.js --usb

# Test with custom USB path
node .claude/test-printer.js --usb --path /dev/ttyUSB0
```

### Finding Printer Information

#### Network Printer IP Address

```bash
# Check network devices
arp-scan --localnet

# Or use nmap to scan your subnet (adjust 192.168.1 as needed)
nmap -sn 192.168.1.0/24

# Or use ping if you know the approximate IP
ping 192.168.1.100
```

#### USB Printer Device Path

```bash
# List all USB devices (Linux)
ls /dev/ttyUSB*
ls /dev/usb/lp*

# List USB devices with details (Linux)
lsusb

# Check permissions (might need sudo)
ls -la /dev/ttyUSB0
```

### What the Test Does

The test script performs these checks:

1. ✅ **Connection**: Establishes connection to printer
2. ✅ **Simple Text**: Prints basic text
3. ✅ **Text Alignment**: Tests left, center, and right alignment
4. ✅ **Text Styling**: Tests bold, underline, and combined styles
5. ✅ **Text Sizes**: Tests different text sizes
6. ✅ **Barcode**: Prints a CODE39 barcode
7. ✅ **QR Code**: Prints a QR code
8. ✅ **Line Separator**: Draws a line
9. ✅ **Table**: Prints a simple table
10. ✅ **Paper Cut**: Cuts the paper

### Expected Output

If successful, you should see in the terminal:

```
🖨️  ESC/POS Printer Test Script
================================

Connection Type: NETWORK
IP Address: 192.168.1.100
Port: 9100

Opening printer connection...
✅ Connected to printer

Test 1: Printing simple text...
Test 2: Printing text with different alignments...
...
✅ Printer connection closed

✅ All tests completed!
Check your printer for the output.
```

And your printer should print a test receipt with all the content.

### Troubleshooting

#### "Error opening printer"
- **Network**: Check IP address and port are correct
- **USB**: Check device path is correct and you have permissions (`sudo`)
- Verify printer is powered on and connected
- Check firewall (port 9100 must be open for network printers)

#### "Permission denied" (USB)
```bash
# Add user to lp group
sudo usermod -a -G lp $USER

# Then log out and log back in, or run:
newgrp lp
```

#### Printer doesn't print anything
- Ensure the test completes without errors
- Check printer has paper
- Check if printer is in offline/sleep mode
- Try testing with a simpler command first

#### "Test timed out"
- Network might be slow or printer unresponsive
- Try increasing the timeout in the script (change 30000 to 60000)
- Check network connectivity

### Testing with n8n

Once the local test works, you can test with n8n:

1. Ensure n8n is running: `npm run dev`
2. Create a new workflow
3. Add the ESC/POS Printer node
4. Configure with the same printer credentials
5. Add content blocks
6. Execute the workflow

### Creating a Simple Test

For quick testing without all features, create a minimal script:

```javascript
const escpos = require('escpos');

const device = new escpos.Network('192.168.1.100', 9100);
device.open((err) => {
  if (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }

  const printer = new escpos.Printer(device);
  printer.text('Hello World!').cut();
  printer.close();
  device.close(() => console.log('Done!'));
});
```

Save as `quick-test.js` and run: `node quick-test.js`
