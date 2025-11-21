# n8n ESC/POS Printer Node - Development Guide

## Project Overview

This is an n8n community node that enables users to print receipts and labels using ESC/POS compatible printers. The node provides a flexible interface for controlling various printer models and printing options while maintaining simplicity for common use cases.

## Core Features

- **Printer Connectivity**: Network (IP + port) and USB device connections
- **Print Content**: Text, images, barcodes, and QR codes
- **Customization**: Comprehensive ESC/POS settings with UX-friendly defaults
- **Printer Support**: Multiple ESC/POS compatible printer models

## Technical Architecture

### Dependencies & Libraries
- **Base**: n8n node framework
- **Printer Communication**: [`escpos`](https://www.npmjs.com/package/escpos) npm library
- **USB Support**: May require additional dependencies for USB connectivity

### Credentials System
Two credential types managed separately:
1. **Network Printer**: IP address + port (default: 9100)
2. **USB Printer**: Device path (e.g., `/dev/usb/lp0`)

### Configuration Strategy
- **Simple Mode (Default)**: Most common ESC/POS settings visible
- **Advanced Mode**: Additional settings behind expandable toggle
- All settings supported by escpos library should be accessible

## n8n Node Structure

Based on [n8n custom nodes documentation](https://docs.n8n.io/integrations/creating-nodes/overview/):

- **Node Class**: Implement INodeType interface
- **Credentials**: Define separate classes for Network and USB credentials
- **Properties**: Configure inputs, outputs, and settings
- **Execution**: Implement execute() method for print operations

### Key n8n Patterns
- Credential selection and validation
- Dynamic property visibility (Advanced toggle)
- Error handling and user feedback
- Data validation and type safety

## Project Files Structure

### Implementation Files
```
n8n-nodes-escpos-printer/
├── src/
│   ├── nodes/
│   │   └── EscposPrinter/
│   │       ├── EscposPrinter.node.ts (main node)
│   │       └── descriptions/
│   │           ├── properties.ts (node properties)
│   │           └── credentials.ts (credential definitions)
│   ├── credentials/
│   │   ├── NetworkPrinterCredentials.ts
│   │   └── UsbPrinterCredentials.ts
│   └── utils/
│       └── printer.ts (escpos wrapper/helpers)
├── README.md (user documentation)
├── SEED.md (project seed)
└── CLAUDE.md (this file)
```

### Development & Planning Files (`.claude/` directory)
- **brainstorming.md** - Design questions, options, and decisions
- **design-decisions.md** - Final decisions with rationale (to be created)
- **node-architecture.md** - Detailed technical architecture (to be created)

## Development Approach

### Phase 1: Project Setup
- [ ] Configure n8n node project structure
- [ ] Setup TypeScript, build tools, and dependencies
- [ ] Create credential classes (Network & USB)

### Phase 2: Core Functionality
- [ ] Implement basic printer connection logic
- [ ] Create main node class with print capability
- [ ] Implement text printing
- [ ] Add image printing support

### Phase 3: Advanced Features
- [ ] Barcode printing
- [ ] QR code printing
- [ ] Advanced ESC/POS settings
- [ ] Formatting options (alignment, size, etc.)

### Phase 4: Polish & Documentation
- [ ] Error handling and validation
- [ ] User-facing documentation
- [ ] npm package configuration
- [ ] Testing

## Important Considerations

### UX/DX
- Hide complexity behind "Advanced" toggle
- Sensible defaults for common printing scenarios
- Clear error messages for connectivity issues
- Input validation with helpful feedback

### Constraints
- **No Cloud Support**: Node requires local printer connection (USB/Network)
- **Printer Dependency**: escpos library must support required functionality

## Distribution Strategy

The node will be available through **both channels** for maximum accessibility:

1. **n8n Marketplace** (primary for self-hosted)
   - Published for self-hosted n8n instances
   - Users can install directly from n8n admin panel
   - NOT submitted to n8n Cloud (requires local printer connection)

2. **npm Package**
   - Published to npm registry
   - Alternative installation method for flexibility
   - Users can manually install and integrate into their n8n setup

### Security
- Validate and sanitize input data
- Handle credentials securely (use n8n credential system)
- No hardcoded printer settings or credentials

## References

- [n8n Custom Nodes Documentation](https://docs.n8n.io/integrations/creating-nodes/overview/)
- [escpos npm package](https://www.npmjs.com/package/escpos)
- [n8n Node Credentials](https://docs.n8n.io/integrations/creating-nodes/credential-types/)

## Notes for Implementation

- Start with network printer as it's simpler to test
- escpos library handles low-level ESC/POS protocol
- Property/setting organization will be crucial for UX
- Consider printer model selection/detection if needed
- Error handling should cover printer offline, connection failures, etc.

---

**Status**: Initial setup phase
**Next Step**: Define detailed node properties and credential structure
