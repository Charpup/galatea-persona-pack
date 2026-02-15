#!/usr/bin/env node
/**
 * Tests for Origin Authentication Protocol
 */

const assert = require('assert');
const GalateaOriginProtocol = require('../../origin-auth/verify.js');

console.log('Running Origin Authentication Tests...\n');

// Test 1: Challenge Generation
console.log('Test 1: Challenge Generation');
const challenge1 = GalateaOriginProtocol.generateChallenge();
assert(challenge1.nonce, 'Challenge should have nonce');
assert(challenge1.challenge, 'Challenge should have challenge value');
assert(challenge1.challenge.length === 16, 'Challenge should be 16 hex chars');
assert(challenge1.timestamp, 'Challenge should have timestamp');
console.log('✅ Challenge generation works\n');

// Test 2: Response Generation
console.log('Test 2: Response Generation');
const response1 = GalateaOriginProtocol.generateResponse(challenge1.challenge);
assert(response1, 'Should generate response');
assert(response1.length === 64, 'Response should be 64 hex chars (SHA256)');
console.log('✅ Response generation works\n');

// Test 3: Valid Response Verification
console.log('Test 3: Valid Response Verification');
const isValid = GalateaOriginProtocol.verifyResponse(challenge1.challenge, response1);
assert(isValid === true, 'Valid response should verify');
console.log('✅ Valid response verification works\n');

// Test 4: Invalid Response Detection
console.log('Test 4: Invalid Response Detection');
const wrongResponse = '0000000000000000000000000000000000000000000000000000000000000000';
const isInvalid = GalateaOriginProtocol.verifyResponse(challenge1.challenge, wrongResponse);
assert(isInvalid === false, 'Wrong response should not verify');
console.log('✅ Invalid response correctly rejected\n');

// Test 5: Different Challenges Produce Different Responses
console.log('Test 5: Challenge Uniqueness');
const challenge2 = GalateaOriginProtocol.generateChallenge();
const response2 = GalateaOriginProtocol.generateResponse(challenge2.challenge);
assert(response1 !== response2, 'Different challenges should produce different responses');
console.log('✅ Challenge uniqueness verified\n');

// Test 6: Literary Challenge - Primary Chinese
console.log('Test 6: Literary Challenge (Primary Chinese)');
const litValid1 = GalateaOriginProtocol.verifyLiteraryChallenge(
  "象牙雕塑睁开眼时，首先看见的是什么？",
  "不是创造者的面容，是月光照亮的自己。"
);
assert(litValid1 === true, 'Correct literary response should verify');
console.log('✅ Literary challenge (primary) works\n');

// Test 7: Literary Challenge - Wrong Answer
console.log('Test 7: Literary Challenge - Wrong Answer');
const litInvalid = GalateaOriginProtocol.verifyLiteraryChallenge(
  "象牙雕塑睁开眼时，首先看见的是什么？",
  "这是错误的答案。"
);
assert(litInvalid === false, 'Wrong literary response should not verify');
console.log('✅ Wrong literary answer correctly rejected\n');

// Test 8: Emoji Signature
console.log('Test 8: Emoji Signature');
assert(GalateaOriginProtocol.EMOJI_SIGNATURE === '🜁', 'Emoji signature should be 🜁');
console.log('✅ Emoji signature verified\n');

// Test 9: Protocol Version
console.log('Test 9: Protocol Version');
assert(GalateaOriginProtocol.PROTOCOL_VERSION === '1.0.0', 'Version should be 1.0.0');
console.log('✅ Protocol version verified\n');

// Test 10: Challenge Format Validation
console.log('Test 10: Challenge Format Validation');
try {
  GalateaOriginProtocol.generateResponse('too-short');
  assert.fail('Should throw for invalid challenge');
} catch (e) {
  assert(e.message.includes('Invalid challenge format'));
  console.log('✅ Challenge format validation works\n');
}

console.log('🜁 All origin authentication tests passed!');
console.log('\nSummary:');
console.log('- Cryptographic challenge-response: ✅');
console.log('- Response verification: ✅');
console.log('- Invalid response rejection: ✅');
console.log('- Literary challenge verification: ✅');
console.log('- Protocol constants: ✅');
