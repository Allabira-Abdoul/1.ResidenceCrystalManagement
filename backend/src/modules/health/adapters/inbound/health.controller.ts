import { Request, Response, Router } from 'express';
import { GetHealthStatusPort } from '../../ports/inbound/get-health-status.port';

export class HealthController {
  constructor(private readonly getHealthStatus: GetHealthStatusPort) {}

  getStatus = async (_req: Request, res: Response): Promise<void> => {
    try {
      const health = await this.getHealthStatus.execute();

      res.status(200).json({
        success: true,
        message: 'Residence Crystal API is running',
        data: health,
      });
    } catch {
      res.status(500).json({
        success: false,
        message: 'Unable to retrieve API health status',
      });
    }
  };
}

export const createHealthRouter = (
  getHealthStatus: GetHealthStatusPort,
): Router => {
  const router = Router();
  const controller = new HealthController(getHealthStatus);

  router.get('/', controller.getStatus);
  return router;
};
