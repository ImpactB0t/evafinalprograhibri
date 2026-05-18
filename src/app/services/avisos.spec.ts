import { TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from '@jest/globals';

import { Avisos } from './avisos';

describe('Avisos', () => {
  let service: Avisos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Avisos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
