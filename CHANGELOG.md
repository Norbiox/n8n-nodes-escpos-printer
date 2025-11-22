# Changelog

All notable changes to the n8n ESC/POS Printer Node will be documented in this file.

## [1.1.0] - 2024

### Added
- **Horizontal Line Block**: New content block type for printing separator lines using printer's native `drawLine()` function
- **Reorderable Content Blocks**: Drag-and-drop support to reorder blocks in the UI
- **Number Position for Barcodes**: Moved to common field (no longer in Advanced Options) for easier access
- Comprehensive documentation updates

### Changed
- **Default Barcode Behavior**: Barcodes now print WITHOUT numbers by default (`position: OFF`). Use "Number Position" field to display them
- **QR Code Alignment**: Now centers by default using `DEFAULT_QR_SETTINGS.alignment` throughout execution
- **Image Alignment**: Defaults to left alignment
- **Paper Cutting**: Now adds blank line before cut for better spacing
- Improved async handling for QR codes and images with better error cleanup
- All text styling now properly applies bold, underline, and reverse mode using correct escpos API

### Fixed
- Bold, underline, and bold+underline text formatting now works correctly
- Barcode format conversion from hyphenated format (UPC-A) to escpos format (UPC_A)
- Empty device connections on error that caused subsequent print jobs to hang
- QR codes and images now respect their default alignment values when not explicitly set

### Technical
- Added `executeLine()` method to printer executor
- Improved error handling in async operations with proper device cleanup
- Fixed settings resolver to use proper defaults for all block types

## [1.0.0] - Initial Release

### Added
- Initial release of n8n ESC/POS Printer Node
- Support for Network and USB printer connections
- Content blocks: Text, Barcode, QR Code, Image
- Text formatting: Alignment, Bold, Underline, Font, Size, Line Spacing, Reverse Mode
- Barcode support: UPC-A, UPC-E, EAN13, EAN8, CODE39, ITF, NW7
- Character encoding: UTF-8, GB18030, CP857, ASCII, ISO-8859-1, Shift JIS, EUC-JP
- Global and per-block settings
- Automatic paper cutting
