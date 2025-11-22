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

### Printer Connection Configuration
Printer connection details are configured directly in node properties (no separate credentials):
1. **Network Printer**: IP address + port (default: 9100)
2. **USB Printer**: Device path (e.g., `/dev/usb/lp0`)

### Configuration Strategy
- **Simple Mode (Default)**: Most common ESC/POS settings visible
- **Advanced Mode**: Additional settings behind expandable toggle
- All settings supported by escpos library should be accessible

## n8n Node Structure

Based on [n8n custom nodes documentation](https://docs.n8n.io/integrations/creating-nodes/overview/):

- **Node Class**: Implement INodeType interface
- **Properties**: Configure printer connection (IP/port or device path), content blocks, and print settings
- **Execution**: Implement execute() method for print operations

### Key n8n Patterns
- Conditional property display (show/hide based on printer type)
- Dynamic property visibility (Advanced toggle for formatting options)
- Repeatable collection for content blocks
- Error handling and user feedback
- Data validation and type safety

## Project Files Structure

### Implementation Files
```
n8n-nodes-escpos-printer/
├── nodes/
│   └── EscposPrinter/
│       ├── EscposPrinter.node.ts (main node)
│       ├── types.ts (TypeScript types)
│       ├── constants.ts (constants for options)
│       ├── resources/
│       │   └── nodeProperties.ts (node properties)
│       └── utils/
│           ├── printerExecutor.ts (escpos communication)
│           ├── settingsResolver.ts (settings merging)
│           ├── validators.ts (validation logic)
│           └── index.ts (utilities export)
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
- [x] Configure n8n node project structure
- [x] Setup TypeScript, build tools, and dependencies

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
- No hardcoded printer settings or connection details
- Printer connection details are stored in node configuration (treated as sensitive by n8n)

## References

- [n8n Custom Nodes Documentation](https://docs.n8n.io/integrations/creating-nodes/overview/)
- [escpos npm package](https://www.npmjs.com/package/escpos)
- [n8n Node Credentials](https://docs.n8n.io/integrations/creating-nodes/credential-types/)

## Notes for Implementation

- Start with network printer as it's simpler to test
- escpos library handles low-level ESC/POS protocol
- Property/setting organization will be crucial for UX
- Consider printer model selection/detection if needed
- Error handling should cover printer offline, connection failures, timeouts, etc.
- Printer connection details are configured directly in node properties for simplicity
- No need to manage separate credentials - configuration is stored in the node itself

---

**Status**: Initial setup phase
**Next Step**: Define detailed node properties and credential structure
