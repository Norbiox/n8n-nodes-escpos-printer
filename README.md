# n8n ESC/POS Printer Node

A powerful n8n community node for integrating with ESC/POS compatible printers. Print receipts, labels, tickets, barcodes, QR codes, and images directly from your n8n workflows.

[![MIT License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![npm version](https://img.shields.io/npm/v/n8n-nodes-escpos-printer)](https://www.npmjs.com/package/n8n-nodes-escpos-printer)

## Features

- 🖨️ **Network & USB Support**: Connect to printers via Ethernet (TCP/IP) or USB
- 📝 **Rich Content**: Print text, barcodes, QR codes, images, and horizontal lines
- 🎨 **Flexible Formatting**: Control alignment, font size, bold, underline, reverse mode
- 📦 **Content Blocks**: Repeatable, reorderable blocks for complex layouts
- ⚙️ **Global & Per-Block Settings**: Set defaults globally, override per-block
- 📊 **Multiple Barcode Formats**: UPC-A, UPC-E, EAN13, EAN8, CODE39, ITF, NW7
- 🌍 **Character Encoding**: UTF-8, GB18030, CP857, ASCII, ISO-8859-1, Shift JIS, EUC-JP
- ✂️ **Paper Control**: Automatic paper cutting with spacing before cut
- 🔒 **Secure**: Uses n8n's encrypted credential system

## Installation

### Option 1: n8n Marketplace (Recommended for Self-Hosted)

1. Go to n8n Admin Panel → Community Nodes
2. Search for "ESC/POS Printer"
3. Install directly from the marketplace

### Option 2: npm Package

```bash
npm install n8n-nodes-escpos-printer
```

Then add the node to your n8n custom nodes configuration.

## Printer Configuration

Printer connection details are configured directly in the node (no separate credentials needed).

### Network Printer

For printers connected via Ethernet:

- **IP Address**: Printer's network IP (e.g., `192.168.1.100`)
- **Port**: Network port, usually `9100` for ESC/POS

### USB Printer

For printers connected via USB to the n8n machine:

- **Device Path**: USB device path
  - Linux: `/dev/usb/lp0` or `/dev/ttyUSB0`
  - macOS: `/dev/tty.usbmodem*`
  - Windows: `COM3` (adjust port number)

## Quick Start

1. Add the ESC/POS Printer node to your workflow
2. Select printer type (Network or USB)
3. Enter printer connection details (IP + port for network, device path for USB)
4. Add content blocks (Text, Barcode, QR Code, Image, or Horizontal Line)
5. Execute the workflow

### Simple Example: Print a Receipt

```
Node Settings:
├─ Printer Type: Network
├─ IP Address: 192.168.1.100
├─ Port: 9100
├─ Content Blocks:
│  ├─ Text: "RECEIPT"
│  ├─ Text: "Item 1: $10.00"
│  ├─ Horizontal Line
│  └─ Text: "Total: $10.00"
└─ Cut Paper: ON
```

## Node Configuration

### Global Settings

**Common:**
- **Printer Type**: Network or USB
- **Encoding**: Character encoding (default: UTF-8)
- **Cut Paper**: Auto-cut paper after printing (default: ON)

**Advanced:**
- Global formatting defaults for all text blocks
- Alignment, Bold, Underline, Width, Height, Font, Line Spacing, Reverse Mode

### Content Blocks

Add one or more content blocks to your print job. Blocks can be reordered by dragging. Supported types:

#### Text Block
Print formatted text with optional styling.

**Fields:**
- Text content (supports n8n expressions)
- Advanced: Alignment, Bold, Font, Height, Line Spacing, Reverse Mode, Underline, Width

#### Barcode Block
Print barcodes in multiple formats.

**Fields:**
- Barcode value (supports n8n expressions)
- Format: UPC-A, UPC-E, EAN13, EAN8, CODE39, ITF, NW7
- Number Position: OFF (default), ABV, BLW, BTH - whether to display barcode numbers
- Advanced: Alignment, Font, Height, Include Parity, Width

**Default Behavior:** By default, barcodes print **without numbers**. Use "Number Position" to add them.

#### QR Code Block
Print QR codes with embedded data.

**Fields:**
- QR data: URL, text, contact info, etc. (supports n8n expressions)
- Advanced: Alignment (default: center), Font, Height, Width

**Default Behavior:** QR codes are **centered by default**.

#### Image Block
Print images from URL or file path.

**Fields:**
- Image URL/Path (supports n8n expressions)
- Advanced: Alignment (default: left), Font, Height, Width

#### Horizontal Line Block
Print a horizontal line across the printer width.

**Fields:**
- No additional configuration needed
- Uses printer's native line drawing function for optimal appearance

## Usage Examples

### Receipt with Barcode

```json
{
  "printer": "network",
  "contents": {
    "values": [
      {
        "type": "text",
        "text": "INVOICE #{{$json.invoiceId}}"
      },
      {
        "type": "text",
        "text": "Date: {{$json.date}}"
      },
      {
        "type": "barcode",
        "value": "{{$json.invoiceId}}",
        "format": "CODE39"
      }
    ]
  },
  "cutPaper": true
}
```

### Product Label with QR Code

```json
{
  "printer": "usb",
  "contents": {
    "values": [
      {
        "type": "text",
        "text": "{{$json.productName}}"
      },
      {
        "type": "qrcode",
        "data": "{{$json.productUrl}}"
      }
    ]
  },
  "cutPaper": true
}
```

### Complex Receipt with Multiple Formatting

```json
{
  "printer": "network",
  "advancedSettings": {
    "globalFont": "A",
    "globalWidth": 1,
    "globalHeight": 1
  },
  "contents": {
    "values": [
      {
        "type": "text",
        "text": "RECEIPT",
        "advancedOptions": {
          "alignment": "center",
          "bold": true
        }
      },
      {
        "type": "text",
        "text": "Items:"
      },
      {
        "type": "text",
        "text": "{{$json.items}}"
      },
      {
        "type": "text",
        "text": "Total: {{$json.total}}",
        "advancedOptions": {
          "bold": true,
          "alignment": "right"
        }
      },
      {
        "type": "barcode",
        "value": "{{$json.receiptNumber}}",
        "format": "CODE39",
        "position": "BLW",
        "advancedOptions": {
          "height": 60,
          "width": 2
        }
      }
    ]
  },
  "cutPaper": true
}
```

### Receipt with Divider Lines

```json
{
  "printer": "network",
  "contents": {
    "values": [
      {
        "type": "text",
        "text": "ITEMIZED RECEIPT"
      },
      {
        "type": "line"
      },
      {
        "type": "text",
        "text": "Item 1: $10.00"
      },
      {
        "type": "text",
        "text": "Item 2: $15.00"
      },
      {
        "type": "line"
      },
      {
        "type": "text",
        "text": "TOTAL: $25.00",
        "advancedOptions": {
          "bold": true,
          "alignment": "right"
        }
      }
    ]
  },
  "cutPaper": true
}
```

## Supported Formats

### Barcode Formats
- **UPC-A**: Universal Product Code (12 digits)
- **UPC-E**: Compressed UPC (up to 8 digits)
- **EAN13**: European Article Number (12 digits max)
- **EAN8**: Compressed EAN (7 digits max)
- **CODE39**: Alphanumeric barcode
- **ITF**: Interleaved 2 of 5
- **NW7**: Codabar format

### Character Encodings
- UTF-8 (default)
- GB18030 (Chinese)
- CP857 (Turkish)
- ASCII
- ISO-8859-1 (Latin-1)
- Shift JIS (Japanese)
- EUC-JP (Japanese)

## Printer Compatibility

This node uses the [escpos](https://www.npmjs.com/package/escpos) library, supporting:

- Epson TM series
- Star Micronics
- Zebra printers
- Most ESC/POS compatible thermal printers

Test printer compatibility:
```bash
# Linux
lp -p <printer-name> test.txt

# macOS
lp -d <printer-name> test.txt

# Windows
print test.txt /D:<printer-port>
```

## Troubleshooting

### Printer Not Found (Network)
- Verify printer IP address: `ping <printer-ip>`
- Check network connectivity
- Verify port 9100 is open: `telnet <printer-ip> 9100`
- Ensure printer is powered on and online

### USB Device Not Found (Linux)
```bash
# List USB devices
ls /dev/usb/lp* or ls /dev/ttyUSB*

# Add user to printer group
sudo usermod -a -G lp $USER

# Check permissions
ls -la /dev/ttyUSB0
```

### Connection Timeout
- Check firewall rules for port 9100
- Verify printer is not in sleep/standby mode
- Try pinging printer IP address
- Check printer logs for errors

### Print Quality Issues
- Verify character encoding matches your content
- Test printer independently outside n8n
- Check printer firmware is current
- Adjust width/height multipliers

### Invalid Barcode Data
- **EAN13**: Max 12 characters (13th is parity)
- **EAN8**: Max 7 characters (8th is parity)
- Verify barcode value contains only valid characters for format
- Check "Include Parity" setting for EAN formats

## Security

- ✅ Credentials encrypted using n8n's secure storage
- ✅ No sensitive data logged
- ✅ Input validation before sending to printer
- ✅ HTTPS support for remote printers

## Performance

- **Network Printers**: 1-5 seconds per print job
- **USB Printers**: <1 second per print job
- **Large Images**: 5-10 seconds (depends on resolution)
- **Multiple Blocks**: Linear scaling with block count

## Development

### Prerequisites

- Node.js 18+ and npm
- git

### Setup

```bash
git clone https://github.com/n8n-community/n8n-nodes-escpos-printer.git
cd n8n-nodes-escpos-printer
npm install
```

### Commands

```bash
npm run build      # Build for production
npm run lint       # Check code quality
npm run lint:fix   # Auto-fix linting issues
npm run dev        # Start n8n with node in dev mode
```

## Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT - See [LICENSE](LICENSE) for details

## Resources

- [n8n Documentation](https://docs.n8n.io)
- [escpos Library](https://www.npmjs.com/package/escpos)
- [ESC/POS Specification](https://www.epson-biz.com)
- [Thermal Printer Guide](https://www.electronics.com/thermal-printer-guide)

---

**Built with ❤️ for the n8n Community**
