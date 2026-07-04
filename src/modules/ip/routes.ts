import { Router } from 'express';
import { IpController } from './controller.js';
import { IpService } from './service.js';
import { IpRepository } from './repository.js';

const router = Router();
const repository = new IpRepository();
const service = new IpService(repository);
const controller = new IpController(service);

router.get('/', controller.getAll);
router.get('/status/assigned', controller.getAssigned);
router.get('/status/unassigned', controller.getUnassigned);
router.get('/search', controller.search);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.patch('/:id', controller.update);
router.delete('/:id', controller.delete);

export default router;
