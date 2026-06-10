import { Request, Response } from 'express';
import { ClientService } from '../services/index';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { HTTP_STATUS } from '../constants/index';

const clientService = new ClientService();

export const createClient = asyncHandler(async (req: Request, res: Response) => {
  const client = await clientService.create(req.body);
  res.status(HTTP_STATUS.CREATED).json(
    ApiResponse.success('Client created successfully', client)
  );
});

export const getClients = asyncHandler(async (req: Request, res: Response) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const result = await clientService.getAll(page, limit);
  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Clients fetched successfully', result.data, {
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: result.totalPages,
    })
  );
});

export const updateClient = asyncHandler(async (req: Request, res: Response) => {
  const client = await clientService.update(req.params.id as string, req.body);
  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Client updated successfully', client)
  );
});

export const deleteClient = asyncHandler(async (req: Request, res: Response) => {
  await clientService.delete(req.params.id as string);
  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Client deleted successfully')
  );
});
