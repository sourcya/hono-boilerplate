import { Hono } from 'hono'
import { assertExists } from '@std/assert'
import { expect } from "@std/expect";
import { beforeAll, afterAll, describe, it } from "@std/testing/bdd";
// import {beforeEach, afterAll, afterEach} from "jsr:@std/testing/bdd";

let app: Hono;
// let apiResponse: Response;
// let responseBody: Record<string, unknown>;

describe("BDD Testing Showcase", () => {
  
  describe("Feature: Trying BDD", () => {
    
    beforeAll(() => {
      console.log("Setting up the server...");
      app = new Hono();
      
      app.get('/', (c) => c.json({ 
        message: 'SERVER RUNNING', 
        version: '1.0.0',
        status: 'healthy' 
      }, 200));
    });

    afterAll(() => {
      console.log("🧹 Cleaning up test environment");
    });

    it("should indicate the server is healthy and operational", async () => {
      const response = await app.request('http://localhost/');
      const body = await response.json();

      expect(response.status).toBe(200);
      expect(body.status).toBe('healthy');
      expect('message' in body).toBe(true);
      assertExists(body.version);
    });
  });

  describe("Feature: System Resilience and Error Handling", () => {
    
    describe("Context: When the system encounters unexpected conditions", () => {
      
      it("should gracefully handle malformed JSON requests", async () => {
        const response = await app.request('http://localhost/hello/world', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: '{ invalid json }'
        });
        expect(response.status).toBeGreaterThanOrEqual(400);
      });
    });
  });
});

/**
 * BDD VOCABULARY REFERENCE:
 * 
 * STRUCTURE KEYWORDS:
 * - Feature: High-level functionality being tested
 * - Scenario: Specific behavior or use case
 * - Context: Situational grouping of related scenarios
 * - Given: Initial state or preconditions
 * - When: Action or event that triggers the behavior
 * - Then: Expected outcome or result
 * 
 * TEST ORGANIZATION:
 * - describe(): Groups related tests (Features, Contexts, Scenarios)
 * - it(): Individual test case (should read like a specification)
 * - beforeAll/afterAll: Setup/cleanup for entire test suite
 * - beforeEach/afterEach: Setup/cleanup for each individual test
 * 
 * NAMING CONVENTIONS:
 * - Use "should" statements for test descriptions
 * - Write test names that complete the sentence "It should..."
 * - Use natural language that business stakeholders can understand
 * - Be specific about the expected behavior
 * 
 * ASSERTION STYLES:
 * - expect().toBe(): Exact equality
 * - expect().toMatch(): Pattern matching
 * - assertExists(): Verify presence of values
 * - assertEquals(): Standard equality assertion
 * - assertNotEquals(): Verify values are different
 */
