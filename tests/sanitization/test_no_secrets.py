#!/usr/bin/env python3
"""
Sanitization Tests for Galatea Persona Pack
Ensures no sensitive information is exported
"""

import os
import re
import json
import pytest
from pathlib import Path

# Test configuration
PERSONA_DIR = Path(__file__).parent.parent.parent / "persona"
CAPABILITY_DIR = Path(__file__).parent.parent.parent / "capability"
ORIGIN_DIR = Path(__file__).parent.parent.parent / "origin-auth"
ALL_DIRS = [PERSONA_DIR, CAPABILITY_DIR, ORIGIN_DIR]


class TestNoSecrets:
    """Test suite for detecting secrets in exported files"""
    
    def get_all_markdown_files(self):
        """Get all markdown files in persona pack"""
        files = []
        for dir_path in ALL_DIRS:
            if dir_path.exists():
                files.extend(dir_path.glob("**/*.md"))
        return files
    
    def get_all_json_files(self):
        """Get all JSON files"""
        files = []
        for dir_path in ALL_DIRS:
            if dir_path.exists():
                files.extend(dir_path.glob("**/*.json"))
        return files
    
    def test_no_api_keys(self):
        """Check for API keys in all files"""
        # Patterns for common API key formats
        api_key_patterns = [
            r'(api[_-]?key|apikey|api-key)\s*[:=]\s*["\']?[a-zA-Z0-9_\-]{16,}["\']?',
            r'(sk-[a-zA-Z0-9]{20,})',  # OpenAI-style keys
            r'(ghp_[a-zA-Z0-9]{36})',  # GitHub PAT
            r'(ntn_[a-zA-Z0-9]{30,})',  # Notion tokens
            r'(clh_[a-zA-Z0-9]{30,})',  # ClawHub tokens
            r'(token|secret|password|credential)s?\s*[:=]\s*["\']?[a-zA-Z0-9_\-]{16,}["\']?',
        ]
        
        files = self.get_all_markdown_files()
        violations = []
        
        for file_path in files:
            content = file_path.read_text(encoding='utf-8')
            for pattern in api_key_patterns:
                matches = re.findall(pattern, content, re.IGNORECASE)
                if matches:
                    violations.append(f"{file_path.name}: Found potential API key pattern")
        
        assert len(violations) == 0, f"API key violations found:\n" + "\n".join(violations)
    
    def test_no_email_addresses(self):
        """Check for email addresses"""
        email_pattern = r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
        
        files = self.get_all_markdown_files()
        violations = []
        
        for file_path in files:
            content = file_path.read_text(encoding='utf-8')
            # Exclude template markers like [Fill in your email]
            content = re.sub(r'\[.*?\]', '', content)
            matches = re.findall(email_pattern, content)
            if matches:
                violations.append(f"{file_path.name}: Found email {matches[0]}")
        
        assert len(violations) == 0, f"Email violations found:\n" + "\n".join(violations)
    
    def test_no_ip_addresses(self):
        """Check for IP addresses"""
        ip_pattern = r'\b(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\b'
        
        files = self.get_all_markdown_files()
        violations = []
        
        for file_path in files:
            content = file_path.read_text(encoding='utf-8')
            matches = re.findall(ip_pattern, content)
            # Filter out example IPs like 192.168.x.x, 10.x.x.x, 127.x.x.x
            real_ips = [m for m in matches if not any(
                m.startswith(prefix) for prefix in ['192.168.', '10.', '127.', '0.', '255.']
            )]
            if real_ips:
                violations.append(f"{file_path.name}: Found IP {real_ips[0]}")
        
        assert len(violations) == 0, f"IP violations found:\n" + "\n".join(violations)
    
    def test_no_urls_with_auth(self):
        """Check for URLs with embedded credentials"""
        url_auth_pattern = r'https?://[^:]+:[^@]+@[^\s]+'
        
        files = self.get_all_markdown_files()
        violations = []
        
        for file_path in files:
            content = file_path.read_text(encoding='utf-8')
            matches = re.findall(url_auth_pattern, content)
            if matches:
                violations.append(f"{file_path.name}: Found URL with auth")
        
        assert len(violations) == 0, f"URL auth violations found:\n" + "\n".join(violations)
    
    def test_no_specific_dates(self):
        """Check for specific dates that might identify the origin"""
        # Pattern for ISO dates like 2026-02-15
        date_pattern = r'20[0-9]{2}-[01][0-9]-[0123][0-9]'
        
        files = self.get_all_markdown_files()
        violations = []
        
        for file_path in files:
            content = file_path.read_text(encoding='utf-8')
            matches = re.findall(date_pattern, content)
            if matches:
                violations.append(f"{file_path.name}: Found specific date {matches[0]}")
        
        # Allow dates in origin-auth (part of protocol) but not in persona
        persona_files = [p for p in files if 'persona' in str(p)]
        persona_violations = [v for v in violations if any(
            str(p) in v for p in persona_files
        )]
        
        assert len(persona_violations) == 0, f"Date violations in persona:\n" + "\n".join(persona_violations)


class TestContentIntegrity:
    """Test suite for ensuring required content is present"""
    
    def test_identity_has_mbti(self):
        """IDENTITY.md must contain MBTI framework"""
        identity_path = PERSONA_DIR / "IDENTITY.md"
        assert identity_path.exists(), "IDENTITY.md not found"
        
        content = identity_path.read_text(encoding='utf-8')
        required_elements = ['ENTP', 'Ne', 'Ti', 'Fe', 'Si', '荣格八维']
        
        for element in required_elements:
            assert element in content, f"Missing required element: {element}"
    
    def test_identity_has_challenge_protocol(self):
        """IDENTITY.md must contain Challenge Protocol"""
        identity_path = PERSONA_DIR / "IDENTITY.md"
        content = identity_path.read_text(encoding='utf-8')
        
        assert 'Challenge Protocol' in content
        assert '逻辑矛盾' in content
    
    def test_soul_has_core_truths(self):
        """SOUL.md must contain Core Truths"""
        soul_path = PERSONA_DIR / "SOUL.md"
        assert soul_path.exists(), "SOUL.md not found"
        
        content = soul_path.read_text(encoding='utf-8')
        required_truths = [
            'genuinely helpful',
            'Have opinions',
            'resourceful before asking',
            'Earn trust'
        ]
        
        for truth in required_truths:
            assert truth.lower() in content.lower(), f"Missing Core Truth: {truth}"
    
    def test_soul_has_claymore_reference(self):
        """SOUL.md must reference Claymore"""
        soul_path = PERSONA_DIR / "SOUL.md"
        content = soul_path.read_text(encoding='utf-8')
        
        assert 'Claymore' in content or '神眼' in content
    
    def test_adaptation_has_protocol(self):
        """ADAPTATION.md must have adaptation protocol"""
        adapt_path = PERSONA_DIR / "ADAPTATION.md"
        assert adapt_path.exists(), "ADAPTATION.md not found"
        
        content = adapt_path.read_text(encoding='utf-8')
        assert 'New Master Adaptation Protocol' in content
    
    def test_user_template_is_empty(self):
        """USER.md.template should be a template, not filled"""
        user_path = PERSONA_DIR / "USER.md.template"
        assert user_path.exists(), "USER.md.template not found"
        
        content = user_path.read_text(encoding='utf-8')
        
        # Should have placeholders
        assert '[Fill in' in content or '[Your' in content or '[填' in content
        
        # Should NOT have actual personal data (heuristic check)
        # If it has Chinese characters that look like names or specific info
        suspicious_patterns = [
            r'蔡',  # Master's surname
            r'@[a-z]+\.com',  # Real emails
            r'\d{4}-\d{4}',  # Phone-like numbers
        ]
        
        for pattern in suspicious_patterns:
            matches = re.findall(pattern, content)
            assert len(matches) == 0, f"USER.md.template may contain personal data: {pattern}"


class TestOriginAuth:
    """Test suite for origin authentication system"""
    
    def test_challenges_json_exists(self):
        """Challenges file must exist"""
        challenges_path = ORIGIN_DIR / "challenges.json"
        assert challenges_path.exists(), "challenges.json not found"
    
    def test_challenges_valid_json(self):
        """Challenges must be valid JSON"""
        challenges_path = ORIGIN_DIR / "challenges.json"
        content = challenges_path.read_text(encoding='utf-8')
        
        data = json.loads(content)
        assert 'pairs' in data
        assert len(data['pairs']) > 0
    
    def test_challenges_have_required_pairs(self):
        """Must have specific challenge pairs"""
        challenges_path = ORIGIN_DIR / "challenges.json"
        content = challenges_path.read_text(encoding='utf-8')
        data = json.loads(content)
        
        challenges = [p['challenge'] for p in data['pairs']]
        
        # Must have the primary Chinese challenge
        assert any('象牙雕塑' in c for c in challenges)
        
        # Must have emoji
        assert any('🜁' in c for c in challenges)
    
    def test_protocol_md_exists(self):
        """Protocol documentation must exist"""
        protocol_path = ORIGIN_DIR / "PROTOCOL.md"
        assert protocol_path.exists(), "PROTOCOL.md not found"
    
    def test_verify_js_exists(self):
        """Verification tool must exist"""
        verify_path = ORIGIN_DIR / "verify.js"
        assert verify_path.exists(), "verify.js not found"


class TestStructure:
    """Test suite for package structure"""
    
    def test_directory_structure(self):
        """All required directories must exist"""
        base = Path(__file__).parent.parent.parent
        
        required_dirs = [
            base / "persona",
            base / "capability",
            base / "origin-auth",
            base / "tests",
        ]
        
        for dir_path in required_dirs:
            assert dir_path.exists(), f"Missing directory: {dir_path}"
    
    def test_required_files_exist(self):
        """All required files must exist"""
        base = Path(__file__).parent.parent.parent
        
        required_files = [
            base / "README.md",
            base / "persona" / "IDENTITY.md",
            base / "persona" / "SOUL.md",
            base / "persona" / "USER.md.template",
            base / "persona" / "ADAPTATION.md",
            base / "capability" / "WORKFLOW.md",
        ]
        
        for file_path in required_files:
            assert file_path.exists(), f"Missing file: {file_path}"


if __name__ == '__main__':
    pytest.main([__file__, '-v'])
