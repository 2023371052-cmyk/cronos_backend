import { Test, TestingModule } from '@nestjs/testing';
import { AsesoriasService } from './asesorias.service';

describe('AsesoriasService', () => {
  let service: AsesoriasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AsesoriasService],
    }).compile();

    service = module.get<AsesoriasService>(AsesoriasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
