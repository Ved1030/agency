import { Request, Response } from 'express';
import { BlogService } from '../services/index';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { HTTP_STATUS } from '../constants/index';

const blogService = new BlogService();

export const createBlog = asyncHandler(async (req: Request, res: Response) => {
  const blog = await blogService.create(req.body);
  res.status(HTTP_STATUS.CREATED).json(
    ApiResponse.success('Blog created successfully', blog)
  );
});

export const getBlogs = asyncHandler(async (req: Request, res: Response) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;

  if (req.query.published === 'true') {
    const result = await blogService.getPublished(page, limit);
    res.status(HTTP_STATUS.OK).json(
      ApiResponse.success('Blogs fetched successfully', result.data, {
        page: result.page,
        limit: result.limit,
        total: result.total,
        totalPages: result.totalPages,
      })
    );
    return;
  }

  const result = await blogService.getAll(page, limit);
  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Blogs fetched successfully', result.data, {
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: result.totalPages,
    })
  );
});

export const updateBlog = asyncHandler(async (req: Request, res: Response) => {
  const blog = await blogService.update(req.params.id as string, req.body);
  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Blog updated successfully', blog)
  );
});

export const deleteBlog = asyncHandler(async (req: Request, res: Response) => {
  await blogService.delete(req.params.id as string);
  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Blog deleted successfully')
  );
});
