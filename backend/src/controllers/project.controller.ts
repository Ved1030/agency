import { Request, Response } from 'express';
import { ProjectService } from '../services/index';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { HTTP_STATUS } from '../constants/index';

const projectService = new ProjectService();

export const createProject = asyncHandler(async (req: Request, res: Response) => {
  const project = await projectService.create(req.body);
  res.status(HTTP_STATUS.CREATED).json(
    ApiResponse.success('Project created successfully', project)
  );
});

export const getProjects = asyncHandler(async (req: Request, res: Response) => {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 10;
  const result = await projectService.getAll(page, limit);
  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Projects fetched successfully', result.data, {
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: result.totalPages,
    })
  );
});

export const getProject = asyncHandler(async (req: Request, res: Response) => {
  const project = await projectService.getById(req.params.id as string);
  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Project fetched successfully', project)
  );
});

export const updateProject = asyncHandler(async (req: Request, res: Response) => {
  const project = await projectService.update(req.params.id as string, req.body);
  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Project updated successfully', project)
  );
});

export const deleteProject = asyncHandler(async (req: Request, res: Response) => {
  await projectService.delete(req.params.id as string);
  res.status(HTTP_STATUS.OK).json(
    ApiResponse.success('Project deleted successfully')
  );
});
