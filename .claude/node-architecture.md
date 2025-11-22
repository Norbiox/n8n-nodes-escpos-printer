# Node Architecture - ESC/POS Printer

## Node Structure Overview

The node is organized around a two-tier settings model:
1. **Global settings** - Apply to entire print job and all blocks
2. **Per-block settings** - Override global settings for specific content

---

## Global Settings (Node Level)

### Common Settings
```
├── Printer Type (required, selector)
│   ├── Network
│   └── USB
├── Network Printer Settings (shown when type = Network)
│   ├── IP Address (required)
│   └── Port (required, default: 9100)
├── USB Printer Settings (shown when type = USB)
│   └── Device Path (required, e.g., /dev/usb/lp0)
├── Content Blocks (repeatable collection)
│   └── [Block 1, Block 2, Block 3, ...]
├── Encoding (default: 'UTF8')
│   ├── UTF8
│   ├── GB18030
│   ├── cp857
│   └── [other escpos-supported encodings]
└── Cut Paper After Printing (checkbox, default: ON)
```

### Advanced Settings
```
├── Alignment (default: 'left')
│   ├── Left
│   ├── Center
│   └── Right
├── Bold (checkbox, default: OFF)
├── Underline (checkbox, default: OFF)
├── Width (integer, default: 1)
├── Height (integer, default: 1)
├── Line Spacing (integer, default: 0)
├── Reverse Mode (checkbox, default: OFF)
└── Font (default: 'A')
    ├── Font A
    └── Font B
```

**Note**: These global settings are defaults for all blocks. Barcode and QR blocks override alignment (default: center) and remove some formatting options (bold, underline, line spacing, reverse mode).

---

## Content Blocks (Repeatable Collection)

Each block is independent with its own type and configuration.

### Block: Text

**Common Settings**:
```
├── Type: "text"
├── Text Content (required, string/expression)
└── Description (optional, for UX clarity)
```

**Advanced Settings** (override global defaults):
```
├── Alignment (default: 'left' from global)
├── Bold (default: OFF from global)
├── Underline (default: OFF from global)
├── Width (default: 1 from global)
├── Height (default: 1 from global)
├── Line Spacing (default: 0 from global)
├── Reverse Mode (checkbox, default: OFF from global)
└── Font (default: 'A' from global)
```

### Block: Barcode

**Common Settings**:
```
├── Type: "barcode"
├── Barcode Value (required, string/expression)
├── Barcode Format (required, dropdown)
│   ├── UPC-A
│   ├── UPC-E
│   ├── EAN13
│   ├── EAN8
│   ├── CODE39
│   ├── ITF
│   └── NW7
├── Number Position (default: 'OFF')
│   ├── OFF - Don't display barcode number
│   ├── ABV - Display above barcode
│   ├── BLW - Display below barcode
│   └── BTH - Display both above and below
└── Description (optional)
```

**Advanced Settings** (override global):
```
├── Alignment (default: 'center')
│   ├── Left
│   ├── Center
│   └── Right
├── Width (integer, 1-5, default: 1)
│   └── Controls barcode line thickness
├── Height (integer, 1-255, default: 100)
│   └── Controls barcode vertical dimension
├── Font (default: 'A')
│   ├── Font A
│   └── Font B
└── Include Parity (checkbox, default: ON)
    └── For EAN formats: automatically calculate parity digit
```

**Default Behavior**: By default, barcodes print **without numbers** (position: OFF). Use "Number Position" field to display them.

### Block: QR Code

**Common Settings**:
```
├── Type: "qrcode"
├── QR Data (required, string/expression)
│   └── Can be URL, text, contact info, etc.
└── Description (optional)
```

**Advanced Settings** (override global):
```
├── Alignment (default: 'center')
│   ├── Left
│   ├── Center
│   └── Right
├── Width (integer, default: 1)
│   └── QR code width
├── Height (integer, default: 1)
│   └── QR code height
└── Font (default: 'A')
    ├── Font A
    └── Font B
```

### Block: Image

**Common Settings**:
```
├── Type: "image"
├── Image URL/Path (required, string/expression)
│   └── Can be remote URL or local path
└── Description (optional)
```

**Advanced Settings** (override global defaults):
```
├── Alignment (default: 'left' from global)
├── Width (integer, default: 1 from global)
│   └── Image width in pixels/units
├── Height (integer, default: 1 from global)
│   └── Image height in pixels/units
└── Font (default: 'A' from global)
```

**Status**: ⚠️ **Not yet fully tested** - Image block type is implemented but comprehensive testing and validation are pending.

### Block: Horizontal Line

**Common Settings**:
```
├── Type: "line"
└── Description (optional)
```

**Advanced Settings**: None

**Details**:
- Uses escpos library's native `drawLine()` function
- Prints a horizontal line across the full printer width
- No configuration needed - automatic line drawing
- No styling or alignment options
- Useful for dividing sections on receipts

**Status**: ✅ **Implemented and working**

---

## Data Flow

### 1. Node Configuration (User Setup)
```
User selects printer type (Network or USB)
        ↓
User enters printer connection details (IP/port or device path)
        ↓
User sets global settings (encoding, alignment, etc.)
        ↓
User adds content blocks (repeatable)
        ↓
User configures each block (type, content, per-block overrides)
```

### 2. Node Execution

```
Node receives input data
        ↓
Validate printer connection details and input
        ↓
Connect to printer (Network or USB) based on configured type
        ↓
For each block in order:
    ├─ Apply global settings as defaults
    ├─ Apply per-block overrides
    ├─ Generate escpos commands based on block type
    └─ Send to printer
        ↓
Apply cut paper command (if enabled)
        ↓
Close printer connection
        ↓
Return success result with print details
```

### 3. Error Handling
```
Any error at any step:
    ├─ Connection error
    ├─ Invalid block data
    ├─ Escpos library error
    └─ Device communication error
        ↓
Throw error with full details
        ↓
n8n captures and displays error
```

---

## Property Visibility Logic

### Node Level
```
Common Settings (always visible):
  - Printer Type (Network or USB)
  - Printer Connection Details:
    * If Network: IP Address, Port
    * If USB: Device Path
  - Content Blocks
  - Encoding
  - Cut Paper

Advanced Settings (hidden by default, revealed by toggle):
  - Alignment
  - Bold
  - Underline
  - Width
  - Height
  - Line Spacing
  - Reverse Mode
  - Font
```

### Per-Block Level
```
Each block in the collection has:

Common:
  - Block type selector
  - Primary input (text, barcode value, QR data, image URL)

Advanced:
  - All formatting options (same as node advanced)
  - These override the global advanced settings when set
```

---

## Implementation Priority

### Phase 1: Basic Infrastructure & Core Text Printing ✅ COMPLETE
- [x] Setup n8n node scaffold
- [x] Implement printer type selector and connection properties
- [x] Implement text block type
- [x] Connect to escpos library
- [x] Implement global settings (encoding, alignment, etc.)
- [x] Implement per-block overrides

### Phase 2: Extended Content Types ✅ MOSTLY COMPLETE
- [x] Implement barcode block type
  - [x] All barcode formats (UPC-A, UPC-E, EAN13, EAN8, CODE39, ITF, NW7)
  - [x] Barcode number position (OFF, ABV, BLW, BTH)
  - [x] Default to no numbers (OFF)
- [x] Implement QR code block type
  - [x] Default center alignment
  - [x] Configurable dimensions
- [x] Implement image block type
  - ⚠️ **Not fully tested** - Implementation exists but needs comprehensive testing
- [x] Implement horizontal line block type
  - [x] Native escpos `drawLine()` function
  - [x] No configuration needed

### Phase 3: Polish & Features ✅ MOSTLY COMPLETE
- [x] Error handling and messages
- [x] Connection timeout protection (30 second timeout)
- [x] Proper device cleanup on errors
- [x] Content block reordering (drag-and-drop)
- [x] Text formatting fixes (bold, underline, reverse mode all working)
- [x] Default alignment values for all block types
- [x] Documentation (README, CHANGELOG)
- [x] Paper cutting with spacing (blank line before cut)
- [ ] Additional edge case testing
- [ ] Package configuration for npm

### Future Features (Not in Current Scope)
- [ ] **Empty Lines Block** - Block type for adding one or more blank lines for spacing
- [ ] **Emphasis/Tables Block** - Formatted table or boxed content with borders
- [ ] **Image Printing Testing** - Comprehensive testing and validation of image printing
- [ ] **npm Package Publishing** - Publish to npm registry
- [ ] **Batch Operations** - Queue multiple print jobs
- [ ] **Printer Auto-Detection** - Automatic discovery of available printers
- [ ] **Print History** - Track/log print operations
- [ ] **Print Preview** - Visual preview before printing

---

## Technical Considerations

### Settings Application Order
1. Load global defaults
2. Apply global advanced settings
3. For each block: apply global defaults
4. For each block: apply per-block overrides
5. Pass final settings to escpos method

### Block Processing
- Blocks are processed sequentially
- Each block execution must complete before next starts
- Errors stop execution immediately
- Paper cut happens after all blocks, before connection close

### Printer Connection Configuration
- Printer connection details (IP/port or device path) are configured directly in node properties
- Each node maintains its own printer configuration
- Simple configuration without separate credential management

### Data Mapping
- All text inputs (content, URLs, values) support n8n expressions
- User can map data from previous nodes into any field
- Dynamic content generation from workflow data

---

## File Structure (Implementation)

```
nodes/
└── EscposPrinter/
    ├── EscposPrinter.node.ts (main node class)
    ├── types.ts (TypeScript types for blocks, settings, credentials)
    ├── constants.ts (constants for options, formats, encodings)
    ├── resources/
    │   └── nodeProperties.ts (all node-level properties definition)
    └── utils/
        ├── index.ts (utility exports)
        ├── printerExecutor.ts (handle escpos communication, text/barcode/QR/image printing)
        ├── settingsResolver.ts (merge global + per-block settings)
        ├── validators.ts (validation functions for blocks and credentials)
        └── helpers.ts (utility helper functions)
```

---

## Notes

- This architecture prioritizes simplicity and flexibility
- Per-block overrides give power users full control
- Global defaults reduce repetition for common settings
- Error handling includes timeout protection to prevent hangs
- Printer connection details are configured directly in node properties (no separate credentials)
- Each node maintains its own printer configuration for ease of use
