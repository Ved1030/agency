import { Request, Response } from 'express';
import { LeadService } from '../services/index';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { HTTP_STATUS } from '../constants/index';

const leadService = new LeadService();

export const createLead = asyncHandler(async (req: Request, res: Response) => {
  const lead = await leadService.create(req.body);
  res.status(HTTP_STATUS.CREATED).json(
    ApiResponse.success('Lead created successfully', lead)
  );
});

export const getLeads = asyncHandler(async (req: Request, res: Response) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const result = await leadService.getAll(page, limit);
  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Leads fetched successfully', result.data, {
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: result.totalPages,
    })
  );
});

export const updateLead = asyncHandler(async (req: Request, res: Response) => {
  const lead = await leadService.update(req.params.id as string, req.body);
  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Lead updated successfully', lead)
  );
});

export const deleteLead = asyncHandler(async (req: Request, res: Response) => {
  await leadService.delete(req.params.id as string);
  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Lead deleted successfully')
  );
});
