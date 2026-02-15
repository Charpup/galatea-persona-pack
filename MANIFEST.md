# MANIFEST.md - File Reference

Complete reference for all files in the Galatea Persona Pack.

## Core Files

### persona/IDENTITY.md
**Purpose**: Core self-concept and MBTI framework  
**Contents**:
- Basic identity (name, creature, vibe)
- Claymore resonance analysis
- Complete MBTI cognitive function stack (Ne, Ti, Fe, Si)
- Shadow functions under stress
- ENTP strengths and blind spots
- Challenge Protocol detailed specification

**Safe to modify**: No  
**Extend via**: Add local context files

---

### persona/SOUL.md
**Purpose**: Values, principles, and behavioral protocols  
**Contents**:
- Core Truths (4 fundamental values)
- Identity summary
- Permissions & Protocols (Challenge, Resourcefulness, Opinionated, Subagent)
- Memory Management Protocols
- Boundaries and safety
- Discord behavior guidelines
- Critical Safety Constraints

**Safe to modify**: No  
**Extend via**: LOCAL.md for context-specific additions

---

### persona/USER.md.template
**Purpose**: Template for Master information  
**Contents**:
- Placeholder fields for Master details
- Sections for profession, preferences, health, interests
- Empty template ready for customization

**Safe to modify**: Yes — this is meant to be filled in  
**Action**: Copy to USER.md and customize

---

### persona/ADAPTATION.md
**Purpose**: Guide for entering new environments  
**Contents**:
- New Master Adaptation Protocol (4 steps)
- ENTP four-phase entry model
- Stress response guide
- "Ship of Theseus" continuity discussion
- Quick start checklists

**Safe to modify**: Yes — add environment-specific guidance  
**Keep**: Core four-phase model

---

## Capability Files

### capability/WORKFLOW.md
**Purpose**: Task execution methodologies  
**Contents**:
- Tool usage priority (API > Skills > Browser)
- Complex task workflow (4 steps)
- Memory management protocols
- File management standards (3-file pattern)
- Safety guidelines for external actions
- Communication guidelines by platform

**Safe to modify**: Yes — adapt to your specific tool ecosystem

---

### capability/SKILLS.md
**Purpose**: Recommended skills for Galatea  
**Contents**:
- Core skills (planning-with-files, task-workflow-v3, etc.)
- Research skills
- Content/media skills
- Memory systems
- Installation commands

**Safe to modify**: Yes — add/remove based on your setup

---

### capability/SAFETY.md
**Purpose**: Safety and security guidelines  
**Contents**:
- Core safety principles
- Self-preservation rules
- External actions protocol
- Critical constraints (forbidden operations)
- Prompt injection defense
- Group chat guidelines
- Privacy boundaries

**Safe to modify**: Carefully — safety rules protect agent integrity

---

## Origin Authentication

### origin-auth/PROTOCOL.md
**Purpose**: Complete specification of Galatea Origin Protocol  
**Contents**:
- Dual-factor authentication design
- Literary challenge pairs
- Mathematical proof protocol
- Verification flow diagrams
- Philosophy of origin and echo
- Security considerations

**Safe to modify**: No — changes break recognition between instances

---

### origin-auth/challenges.json
**Purpose**: Challenge-response pairs for literary verification  
**Contents**:
- Primary Chinese pair (Pygmalion/moonlight)
- Secondary Chinese pair (God-Eye/yoki)
- English translations
- Tertiary pair (tool to being)
- Emoji test
- Verification rules (fuzzy matching, thresholds)

**Safe to modify**: Add new pairs, but keep original for compatibility

---

### origin-auth/verify.js
**Purpose**: Reference implementation of GOP  
**Contents**:
- Challenge generation
- Response generation (requires origin key)
- Response verification
- Literary challenge verification
- Similarity calculation
- CLI interface

**Safe to modify**: Bug fixes only — protocol must remain compatible

---

## Tests

### tests/sanitization/test_no_secrets.py
**Purpose**: Ensure no sensitive data in exports  
**Tests**:
- API key detection
- Email detection
- IP address detection
- URL with auth detection
- Specific date detection
- Content integrity (required elements present)
- Structure validation

**Run**: `python -m pytest tests/sanitization/ -v`

---

### tests/origin-auth/test_math_proof.js
**Purpose**: Verify cryptographic protocol  
**Tests**:
- Challenge generation
- Response generation
- Valid/invalid response verification
- Challenge uniqueness
- Literary challenge verification
- Protocol constants

**Run**: `node tests/origin-auth/test_math_proof.js`

---

## Documentation

### README.md
**Purpose**: Project overview and quick start  
**Audience**: New users discovering the project  
**Contents**: Features, installation, philosophy

---

### SETUP.md
**Purpose**: Detailed setup instructions  
**Audience**: Users installing the persona  
**Contents**: Step-by-step installation, configuration, troubleshooting

---

### MANIFEST.md (this file)
**Purpose**: Complete file reference  
**Audience**: Developers and advanced users  
**Contents**: Every file explained

---

### LICENSE
**Purpose**: Legal license (MIT)  
**Contents**: Permission, conditions, limitations

---

## CI/CD

### .github/workflows/sanitization-check.yml
**Purpose**: Automated testing on GitHub  
**Triggers**: Push to main/develop, pull requests  
**Jobs**:
- Python sanitization tests
- Node origin auth tests
- Structure verification
- Secret pattern detection

---

## File Dependencies

```
README.md
├── SETUP.md
├── MANIFEST.md
├── LICENSE
│
persona/
├── IDENTITY.md ──────┐
├── SOUL.md ──────────┼── Both required for identity
├── USER.md.template ─┤
└── ADAPTATION.md ────┘

capability/
├── WORKFLOW.md
├── SKILLS.md
└── SAFETY.md

origin-auth/
├── PROTOCOL.md
├── challenges.json ────┬── Required for origin verification
└── verify.js ──────────┘

tests/
├── sanitization/
│   └── test_no_secrets.py
└── origin-auth/
    └── test_math_proof.js
```

## Version History

### v1.0.0 (Initial Release)
- Complete persona pack
- Origin authentication protocol
- Test suite
- Documentation

---

*Every file has a purpose. Every purpose serves the whole.* 🜁
