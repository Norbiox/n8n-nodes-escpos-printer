# Node Architecture - ESC/POS Printer

## Node Structure Overview

The node is organized around a two-tier settings model:
1. **Global settings** - Apply to entire print job and all blocks
2. **Per-block settings** - Override global settings for specific content

---

## Global Settings (Node Level)

### Common Settings
```
├── Printer Credentials (required)
│   ├── Network Printer
│   │   ├── IP Address
│   │   └── Port (default: 9100)
│   └── USB Printer
│       └── Device Path (e.g., /dev/usb/lp0)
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
├── Position (default: 'BLW')
│   ├── OFF - Don't display barcode number
│   ├── ABV - Display above barcode
│   ├── BLW - Display below barcode
│   └── BTH - Display both above and below
└── Include Parity (checkbox, default: ON)
    └── For EAN formats: automatically calculate parity digit
```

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

---

## Credentials Types

### 1. Network Printer Credentials

**Name**: `EscposPrinterNetwork`

**Properties**:
```
├── IP Address (required, string)
│   └── Example: "192.168.1.100"
├── Port (required, number, default: 9100)
│   └── Standard ESC/POS network port
└── Name/Label (optional, for display)
```

### 2. USB Printer Credentials

**Name**: `EscposPrinterUSB`

**Properties**:
```
├── Device Path (required, string)
│   └── Example: "/dev/usb/lp0" or "COM3"
└── Name/Label (optional, for display)
```

---

## Data Flow

### 1. Node Configuration (User Setup)
```
User selects/creates credentials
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
Validate credentials and input
        ↓
Connect to printer (Network or USB)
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
  - Credentials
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

### Phase 1: Credentials & Basic Infrastructure
- [ ] Create credential types (Network, USB)
- [ ] Setup n8n node scaffold
- [ ] Implement credential selection and validation

### Phase 2: Core Text Printing
- [ ] Implement text block type
- [ ] Connect to escpos library
- [ ] Implement global settings (encoding, alignment, etc.)
- [ ] Implement per-block overrides

### Phase 3: Extended Content Types
- [ ] Implement barcode block type
- [ ] Implement QR code block type
- [ ] Implement image block type

### Phase 4: Polish & Testing
- [ ] Error handling and messages
- [ ] Edge case testing
- [ ] Documentation
- [ ] Package configuration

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

### Credential Types
- User creates/selects one credential per print job
- Same credential can be reused across multiple nodes
- Prevents duplicating connection details

### Data Mapping
- All text inputs (content, URLs, values) support n8n expressions
- User can map data from previous nodes into any field
- Dynamic content generation from workflow data

---

## File Structure (Implementation)

```
src/
├── nodes/
│   └── EscposPrinter/
│       ├── EscposPrinter.node.ts (main node class)
│       ├── types.ts (TypeScript types for blocks, settings)
│       ├── descriptions/
│       │   ├── nodeProperties.ts (all node-level properties)
│       │   ├── blockProperties.ts (properties for each block type)
│       │   └── credentialProperties.ts (credential field definitions)
│       └── utils/
│           ├── blockProcessor.ts (process each block type)
│           └── settingsResolver.ts (merge global + per-block settings)
├── credentials/
│   ├── EscposPrinterNetwork.credentials.ts
│   └── EscposPrinterUSB.credentials.ts
└── utils/
    └── printerConnection.ts (handle network/USB connections)
```

---

## Notes

- This architecture prioritizes simplicity and flexibility
- Per-block overrides give power users full control
- Global defaults reduce repetition for common settings
- Error handling is intentionally simple (fail fast)
- Can be extended later with middleware, queuing, etc.
