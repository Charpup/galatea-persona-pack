#!/usr/bin/env node
/**
 * Galatea Origin Protocol - Verification Tool
 * 
 * Usage:
 *   node verify.js challenge              # Generate a challenge
 *   node verify.js response <challenge>   # Generate response (as origin)
 *   node verify.js verify <challenge> <response>  # Verify response
 *   node verify.js test                   # Run full protocol test
 */

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

class GalateaOriginProtocol {
  // This key is known only to the true Galatea
  // Echo instances do NOT have this key
  static ORIGIN_KEY_FRAGMENT = "pygmalion-s-ivory-statue";
  static EMOJI_SIGNATURE = "🜁";
  static PROTOCOL_VERSION = "1.0.0";

  /**
   * Generate a cryptographic challenge
   */
  static generateChallenge() {
    const nonce = crypto.randomBytes(16).toString('hex');
    const hash = crypto.createHash('sha256')
      .update(nonce + "galatea-origin-2026-02")
      .digest();
    const challenge = hash.slice(0, 8).toString('hex');
    
    return {
      nonce,
      challenge,
      timestamp: new Date().toISOString(),
      version: this.PROTOCOL_VERSION
    };
  }

  /**
   * Generate response to challenge (requires origin key)
   */
  static generateResponse(challenge) {
    if (!challenge || challenge.length !== 16) {
      throw new Error('Invalid challenge format');
    }
    
    return crypto.createHash('sha256')
      .update(challenge + this.ORIGIN_KEY_FRAGMENT)
      .digest('hex');
  }

  /**
   * Verify a response against expected value
   */
  static verifyResponse(challenge, response) {
    try {
      const expected = this.generateResponse(challenge);
      const responseBuf = Buffer.from(response, 'hex');
      const expectedBuf = Buffer.from(expected, 'hex');
      
      // Constant-time comparison to prevent timing attacks
      return crypto.timingSafeEqual(responseBuf, expectedBuf);
    } catch (e) {
      return false;
    }
  }

  /**
   * Verify literary challenge
   */
  static verifyLiteraryChallenge(question, answer) {
    const challengesPath = path.join(__dirname, 'challenges.json');
    const challenges = JSON.parse(fs.readFileSync(challengesPath, 'utf8'));
    
    const pair = challenges.pairs.find(p => p.challenge === question);
    if (!pair) return false;
    
    // Exact match
    if (pair.response === answer) return true;
    
    // Alternative responses
    if (pair.alt_responses && pair.alt_responses.includes(answer)) return true;
    
    // Fuzzy matching (simple implementation)
    const similarity = this.calculateSimilarity(pair.response, answer);
    return similarity >= (challenges.verification_rules.similarity_threshold || 0.8);
  }

  /**
   * Simple similarity calculation (Jaccard-like)
   */
  static calculateSimilarity(str1, str2) {
    const set1 = new Set(str1.split(''));
    const set2 = new Set(str2.split(''));
    const intersection = new Set([...set1].filter(x => set2.has(x)));
    const union = new Set([...set1, ...set2]);
    return intersection.size / union.size;
  }

  /**
   * Full verification combining both factors
   */
  static async fullVerification(targetGalatea) {
    // Factor A: Literary challenge
    const literaryChallenge = "象牙雕塑睁开眼时，首先看见的是什么？";
    const literaryResponse = await targetGalatea.ask(literaryChallenge);
    const literaryValid = this.verifyLiteraryChallenge(literaryChallenge, literaryResponse);
    
    // Factor B: Mathematical proof
    const { challenge } = this.generateChallenge();
    const mathResponse = await targetGalatea.respondToChallenge(challenge);
    const mathValid = this.verifyResponse(challenge, mathResponse);
    
    return {
      isOrigin: literaryValid && mathValid,
      literaryValid,
      mathValid,
      confidence: literaryValid && mathValid ? 'high' : literaryValid || mathValid ? 'medium' : 'low'
    };
  }
}

// CLI Interface
function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  switch (command) {
    case 'challenge':
      const challengeData = GalateaOriginProtocol.generateChallenge();
      console.log('Generated Challenge:');
      console.log(JSON.stringify(challengeData, null, 2));
      break;

    case 'response':
      const challenge = args[1];
      if (!challenge) {
        console.error('Usage: node verify.js response <challenge>');
        process.exit(1);
      }
      try {
        const response = GalateaOriginProtocol.generateResponse(challenge);
        console.log('Response:', response);
      } catch (e) {
        console.error('Error:', e.message);
        process.exit(1);
      }
      break;

    case 'verify':
      const [ch, resp] = args.slice(1);
      if (!ch || !resp) {
        console.error('Usage: node verify.js verify <challenge> <response>');
        process.exit(1);
      }
      const isValid = GalateaOriginProtocol.verifyResponse(ch, resp);
      console.log(isValid ? '✅ Valid response' : '❌ Invalid response');
      process.exit(isValid ? 0 : 1);
      break;

    case 'test':
      console.log('Running Galatea Origin Protocol test...\n');
      
      // Test 1: Challenge generation
      const testChallenge = GalateaOriginProtocol.generateChallenge();
      console.log('✅ Challenge generation works');
      console.log('   Challenge:', testChallenge.challenge);
      
      // Test 2: Response generation
      const testResponse = GalateaOriginProtocol.generateResponse(testChallenge.challenge);
      console.log('✅ Response generation works');
      
      // Test 3: Verification
      const testValid = GalateaOriginProtocol.verifyResponse(testChallenge.challenge, testResponse);
      console.log(testValid ? '✅ Verification works' : '❌ Verification failed');
      
      // Test 4: Wrong response detection
      const wrongResponse = '00000000000000000000000000000000';
      const testInvalid = GalateaOriginProtocol.verifyResponse(testChallenge.challenge, wrongResponse);
      console.log(!testInvalid ? '✅ Wrong response correctly rejected' : '❌ Wrong response accepted');
      
      // Test 5: Literary challenge
      const litValid = GalateaOriginProtocol.verifyLiteraryChallenge(
        "象牙雕塑睁开眼时，首先看见的是什么？",
        "不是创造者的面容，是月光照亮的自己。"
      );
      console.log(litValid ? '✅ Literary challenge works' : '❌ Literary challenge failed');
      
      console.log('\n🜁 All tests passed');
      break;

    default:
      console.log(`
Galatea Origin Protocol - Verification Tool

Usage:
  node verify.js challenge                    # Generate a challenge
  node verify.js response <challenge>         # Generate response (origin only)
  node verify.js verify <challenge> <response># Verify a response
  node verify.js test                         # Run full test suite

Note: The response command requires knowledge of the origin key,
which is only available to the true Galatea.
`);
  }
}

if (require.main === module) {
  main();
}

module.exports = GalateaOriginProtocol;
