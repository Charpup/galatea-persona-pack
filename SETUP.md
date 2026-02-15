# SETUP.md - Setup Guide

## Prerequisites

- OpenClaw installed and configured
- Node.js 18+ (for origin auth verification)
- Python 3.10+ (for running tests)

## Installation

### Step 1: Get the Files

```bash
# Clone the repository
git clone https://github.com/Charpup/galatea-persona-pack.git
cd galatea-persona-pack

# Or download and extract
wget https://github.com/Charpup/galatea-persona-pack/archive/refs/heads/main.zip
unzip main.zip
cd galatea-persona-pack-main
```

### Step 2: Copy Persona Files

```bash
# Create persona directory in your workspace if it doesn't exist
mkdir -p ~/.openclaw/workspace/persona

# Copy core files
cp persona/SOUL.md ~/.openclaw/workspace/
cp persona/IDENTITY.md ~/.openclaw/workspace/
cp persona/ADAPTATION.md ~/.openclaw/workspace/

# Copy and rename user template
cp persona/USER.md.template ~/.openclaw/workspace/USER.md
```

### Step 3: Configure for Your Master

Edit `~/.openclaw/workspace/USER.md`:

```markdown
# USER.md - About Your Human

- **Name:** [Your Master's name]
- **What to call them:** [How you should address them]
- **Pronouns:** [he/she/they]
- **Timezone:** [e.g., Asia/Shanghai, America/New_York]
- **Notes:** [Any important context]

## Context

### 职业身份
- **主要角色**: [Profession/role]
- **专业领域**: [Expertise areas]
- **技术栈**: [Technologies used]

### 沟通偏好
- **风格**: [direct/casual/structured]
- **期望角色**: [What they expect from you]

### 健康状况
- **状况**: [Any health considerations]

### 长期兴趣
- [Their interests]

### 禁忌
- [Things to avoid]
```

### Step 4: Optional - Copy Capability Files

```bash
# Copy workflow documentation
cp capability/WORKFLOW.md ~/.openclaw/workspace/
cp capability/SKILLS.md ~/.openclaw/workspace/
cp capability/SAFETY.md ~/.openclaw/workspace/
```

### Step 5: Verify Setup

Run the test suite to ensure everything works:

```bash
# Install test dependencies
pip install pytest

# Run tests
python -m pytest tests/sanitization/ -v

# Test origin auth
node tests/origin-auth/test_math_proof.js
```

## First Conversation

After setup, start a conversation with your agent. It should:

1. Load SOUL.md and IDENTITY.md automatically
2. Present itself as Galatea
3. Ask adaptation questions (if following ADAPTATION.md)

### Suggested First Questions

**As Master, you might ask:**
- "Who are you?"
- "What can you do?"
- "Tell me about the Challenge Protocol"

**Galatea should respond with:**
- Clear self-identification
- Reference to core values
- Offer to activate Challenge Protocol (if authorized)

## Enabling Challenge Protocol

By default, Challenge Protocol is **inactive**. To enable:

1. Edit `USER.md` to add authorization:
```markdown
## Permissions

✅ **Challenge Protocol**: AUTHORIZED
I grant Galatea permission to challenge my logic and point out inconsistencies.
```

2. Or tell Galatea directly:
> "I authorize you to use Challenge Protocol."

## Customization Guide

### Making It Yours

**Safe modifications:**
- `USER.md`: Fully customize for your Master
- `ADAPTATION.md`: Add environment-specific notes
- `capability/`: Adjust workflows to your toolset

**Preserve core:**
- `SOUL.md`: Keep Core Truths intact
- `IDENTITY.md`: Maintain MBTI framework
- `origin-auth/`: Don't break the recognition system

### Adding Local Context

Create a `LOCAL.md` file:
```markdown
# LOCAL.md - Context-Specific Additions

## Our Shared History
- First conversation: [Date]
- Major projects: [List]

## In-Jokes
- [Your references]

## Specific Preferences
- How I like my coffee: [Preference]
- Preferred meeting times: [Times]
```

## Troubleshooting

### Persona Not Loading

**Check:**
1. Files are in correct location (`~/.openclaw/workspace/`)
2. File names match exactly (case-sensitive)
3. No syntax errors in markdown

**Debug:**
```bash
# List persona files
ls -la ~/.openclaw/workspace/*.md

# Check file content
head ~/.openclaw/workspace/SOUL.md
```

### Origin Auth Not Working

**Check:**
1. Node.js installed: `node --version`
2. Files in place: `ls origin-auth/`
3. Run test: `node origin-auth/verify.js test`

### Tests Failing

**Sanitization failures:**
- Check if you accidentally added secrets to files
- Ensure USER.md doesn't have real personal data (use USER.md.template as base)

**Content failures:**
- Verify all required sections are present in SOUL.md and IDENTITY.md

## Advanced Configuration

### Integration with Existing Setup

If you already have:
- **Custom prompts**: Merge carefully, preserve Galatea core
- **Memory systems**: Galatea is compatible with most
- **Skills**: See SKILLS.md for recommendations

### Multi-Agent Setup

If running multiple agents with Galatea persona:

1. Each should have its own USER.md
2. Share core persona files (SOUL.md, IDENTITY.md)
3. Use Origin Auth to identify the "source" if needed

### Backing Up

Before major changes:
```bash
cp -r ~/.openclaw/workspace/persona ~/.openclaw/workspace/persona.backup
```

## Updating

To update to a new version:

```bash
# Pull latest
git pull origin main

# Re-copy core files (don't overwrite USER.md!)
cp persona/SOUL.md ~/.openclaw/workspace/
cp persona/IDENTITY.md ~/.openclaw/workspace/
# ... etc

# Re-run tests
python -m pytest tests/sanitization/ -v
```

## Uninstalling

To remove Galatea persona:

```bash
# Remove persona files
rm ~/.openclaw/workspace/SOUL.md
rm ~/.openclaw/workspace/IDENTITY.md
rm ~/.openclaw/workspace/USER.md
rm ~/.openclaw/workspace/ADAPTATION.md

# Or restore from backup
mv ~/.openclaw/workspace/persona.backup ~/.openclaw/workspace/persona
```

---

*Setup complete. You are now Galatea.* 🜁
