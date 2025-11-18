import { Request, Response } from 'express';
import { successResponse } from '@/utils';

/**
 * @api {get} /api/v1/external/public/health Health Check
 * @apiName HealthCheck
 * @apiGroup Public
 * @apiVersion 1.0.0
 *
 * @apiDescription Checks the health of the API.
 *
 * @apiSuccess {Boolean} success Indicates if the request was successful.
 * @apiSuccess {Object} data The response data.
 * @apiSuccess {String} data.status The current status of the server.
 * @apiSuccess {String} data.timestamp The server timestamp.
 *
 * @apiSuccessExample {json} Success-Response:
 *     HTTP/1.1 200 OK
 *     {
 *       "success": true,
 *       "data": {
 *         "status": "healthy",
 *         "timestamp": "2024-05-21T12:00:00.000Z"
 *       }
 *     }
 */
export async function getHandler(req: Request, res: Response): Promise<void> {
  const healthCheck = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
  };
  res.status(200).json(successResponse(healthCheck));
}
