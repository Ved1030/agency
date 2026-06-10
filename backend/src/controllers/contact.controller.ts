import { Request, Response } from 'express';
import { ContactService } from '../services/index';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { HTTP_STATUS } from '../constants/index';

const contactService = new ContactService();

export const createContact = asyncHandler(async (req: Request, res: Response) => {
  const contact = await contactService.create(req.body);
  res.status(HTTP_STATUS.CREATED).json(
    ApiResponse.success('Contact message sent successfully', contact)
  );
});

export const getContacts = asyncHandler(async (req: Request, res: Response) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const result = await contactService.getAll(page, limit);
  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Contacts fetched successfully', result.data, {
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: result.totalPages,
    })
  );
});

export const deleteContact = asyncHandler(async (req: Request, res: Response) => {
  await contactService.delete(req.params.id as string);
  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Contact deleted successfully')
  );
});
