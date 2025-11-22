# ESC/POS Printer Node for n8n

This document is a seed description of the project and its features. It should be expanded and refined as the project progresses.

## Project description

This n8n community node allows you to print receipts and labels using ESC/POS printers. It supports various printer models and provides options for customizing print jobs.

## Features

- Connect to ESC/POS printers via network or USB (printer must be connected via USB to the machine running n8n)
- Print receipts and labels
- Customize print jobs with various options
- Support for multiple printer models
- Print text, images, barcodes, and QR codes
- Supports different printing settings

## Technical details

The node uses the [escpos](https://www.npmjs.com/package/escpos) library to communicate with the printer.

Printer connection details are configured directly in the node properties:
- **Network Printer**: IP address and port (9100 by default)
- **USB Printer**: Device path (e.g. /dev/usb/lp0)

This allows for simple configuration without managing separate credentials.

The node allows to use all settings supported by the [escpos](https://www.npmjs.com/package/escpos) library. However we should limit the amount of settings visible by default to the most common ones to keep the node simple and easy to use. The rest should be hidden behind an "Advanced" toggle.

The node should be build according to best standards and practices for n8n community nodes.
We should start with [n8n custom nodes docs](https://docs.n8n.io/integrations/creating-nodes/overview/) to get a feel for the process.

## Publishing

The node will not be submitted though for verification to be available in n8n Cloud as it requires a printer to be connected to the machine running n8n.

However we will publish it to npm to make it available to the n8n community.

## Documentation

The node will be documented in this repository's README.md file.

## License

The node is licensed under the MIT license.
