export const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Task Management API',
    version: '1.0.0',
    description: `
      A comprehensive REST API for managing users and their tasks (to-do lists).
      
      ## Features
      - User registration and authentication with JWT tokens
      - Complete task management (CRUD operations)
      - User profile management
      - Task statistics and filtering
      - Comprehensive error handling
      
      ## Authentication
      Most endpoints require authentication. Use the /api/auth/login endpoint to get a JWT token,
      then include it in the Authorization header as: \`Bearer your_jwt_token\`
      
      ## Getting Started
      1. Register a new user with \`POST /api/auth/register\`
      2. Login with \`POST /api/auth/login\` to get your JWT token
      3. Use the token to access protected endpoints
      4. Start managing your tasks!
    `,
    contact: {
      name: 'API Support',
      email: 'support@taskapi.com'
    },
    license: {
      name: 'MIT',
      url: 'https://opensource.org/licenses/MIT'
    }
  },
  servers: [
    {
      url: process.env.NODE_ENV === 'production' 
        ? 'https://your-api-domain.com' 
        : `http://localhost:${process.env.PORT || 3000}`,
      description: process.env.NODE_ENV === 'production' ? 'Production server' : 'Development server',
    },
  ],
  tags: [
    {
      name: 'Health',
      description: 'Health check and server status endpoints'
    },
    {
      name: 'Authentication',
      description: 'User authentication and authorization endpoints'
    },
    {
      name: 'Users',
      description: 'User profile management endpoints'
    },
    {
      name: 'Tasks',
      description: 'Task management endpoints (CRUD operations, statistics)'
    }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Enter your JWT token obtained from the login endpoint'
      },
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            example: 'cuid_example_123'
          },
          email: {
            type: 'string',
            format: 'email',
            example: 'user@example.com'
          },
          name: {
            type: 'string',
            example: 'John Doe'
          },
          createdAt: {
            type: 'string',
            format: 'date-time'
          },
          updatedAt: {
            type: 'string',
            format: 'date-time'
          }
        }
      },
      UserProfile: {
        allOf: [
          { $ref: '#/components/schemas/User' },
          {
            type: 'object',
            properties: {
              _count: {
                type: 'object',
                properties: {
                  tasks: {
                    type: 'number',
                    example: 5
                  }
                }
              }
            }
          }
        ]
      },
      Task: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            example: 'cuid_task_123'
          },
          title: {
            type: 'string',
            example: 'Complete project documentation'
          },
          description: {
            type: 'string',
            example: 'Write comprehensive API documentation using Swagger'
          },
          completed: {
            type: 'boolean',
            example: false
          },
          createdAt: {
            type: 'string',
            format: 'date-time'
          },
          updatedAt: {
            type: 'string',
            format: 'date-time'
          },
          userId: {
            type: 'string',
            example: 'cuid_user_123'
          }
        }
      },
      RegisterRequest: {
        type: 'object',
        required: ['email', 'password', 'name'],
        properties: {
          email: {
            type: 'string',
            format: 'email',
            example: 'user@example.com'
          },
          password: {
            type: 'string',
            minLength: 6,
            example: 'password123'
          },
          name: {
            type: 'string',
            example: 'John Doe'
          }
        }
      },
      LoginRequest: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: {
            type: 'string',
            format: 'email',
            example: 'user@example.com'
          },
          password: {
            type: 'string',
            example: 'password123'
          }
        }
      },
      AuthResponse: {
        type: 'object',
        properties: {
          user: {
            $ref: '#/components/schemas/User'
          },
          token: {
            type: 'string',
            example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
          }
        }
      },
      CreateTaskRequest: {
        type: 'object',
        required: ['title'],
        properties: {
          title: {
            type: 'string',
            example: 'Complete project documentation'
          },
          description: {
            type: 'string',
            example: 'Write comprehensive API documentation using Swagger'
          }
        }
      },
      UpdateTaskRequest: {
        type: 'object',
        properties: {
          title: {
            type: 'string',
            example: 'Updated task title'
          },
          description: {
            type: 'string',
            example: 'Updated task description'
          },
          completed: {
            type: 'boolean',
            example: true
          }
        }
      },
      UpdateUserRequest: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            example: 'John Doe Updated'
          },
          email: {
            type: 'string',
            format: 'email',
            example: 'newemail@example.com'
          }
        }
      },
      TaskStatistics: {
        type: 'object',
        properties: {
          total: {
            type: 'number',
            example: 10
          },
          completed: {
            type: 'number',
            example: 7
          },
          pending: {
            type: 'number',
            example: 3
          },
          completionRate: {
            type: 'number',
            example: 0.7
          }
        }
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          error: {
            type: 'string',
            example: 'Bad Request'
          },
          message: {
            type: 'string',
            example: 'Invalid input data'
          }
        }
      },
      ValidationErrorResponse: {
        type: 'object',
        properties: {
          error: {
            type: 'string',
            example: 'Validation Error'
          },
          message: {
            type: 'string',
            example: 'Invalid input data'
          },
          details: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                field: {
                  type: 'string',
                  example: 'email'
                },
                message: {
                  type: 'string',
                  example: 'Invalid email format'
                }
              }
            }
          }
        }
      }
    },
    responses: {
      UnauthorizedError: {
        description: 'Access token is missing or invalid',
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/ErrorResponse'
            },
            example: {
              error: 'Unauthorized',
              message: 'Invalid or missing authentication token'
            }
          }
        }
      },
      ValidationError: {
        description: 'Request validation failed',
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/ValidationErrorResponse'
            }
          }
        }
      },
      NotFoundError: {
        description: 'Resource not found',
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/ErrorResponse'
            },
            example: {
              error: 'Not Found',
              message: 'Resource not found'
            }
          }
        }
      }
    }
  },
  paths: {
    '/health': {
      get: {
        summary: 'Health check endpoint',
        tags: ['Health'],
        responses: {
          '200': {
            description: 'Server is healthy',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: {
                      type: 'string',
                      example: 'OK'
                    },
                    timestamp: {
                      type: 'string',
                      format: 'date-time'
                    },
                    uptime: {
                      type: 'number',
                      example: 3600
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/auth/register': {
      post: {
        summary: 'Register a new user',
        tags: ['Authentication'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/RegisterRequest'
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'User registered successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/AuthResponse'
                }
              }
            }
          },
          '400': {
            $ref: '#/components/responses/ValidationError'
          },
          '409': {
            description: 'Conflict - user already exists',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse'
                },
                example: {
                  error: 'Conflict',
                  message: 'User with this email already exists'
                }
              }
            }
          }
        }
      }
    },
    '/api/auth/login': {
      post: {
        summary: 'Login with email and password',
        tags: ['Authentication'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/LoginRequest'
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'Login successful',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/AuthResponse'
                }
              }
            }
          },
          '400': {
            $ref: '#/components/responses/ValidationError'
          },
          '401': {
            $ref: '#/components/responses/UnauthorizedError'
          }
        }
      }
    },
    '/api/users/profile': {
      get: {
        summary: 'Get current user profile',
        tags: ['Users'],
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'User profile retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/UserProfile'
                }
              }
            }
          },
          '401': {
            $ref: '#/components/responses/UnauthorizedError'
          }
        }
      },
      put: {
        summary: 'Update current user profile',
        tags: ['Users'],
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/UpdateUserRequest'
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'User profile updated successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/User'
                }
              }
            }
          },
          '400': {
            $ref: '#/components/responses/ValidationError'
          },
          '401': {
            $ref: '#/components/responses/UnauthorizedError'
          },
          '409': {
            description: 'Conflict - email already exists',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/ErrorResponse'
                },
                example: {
                  error: 'Conflict',
                  message: 'Email already exists'
                }
              }
            }
          }
        }
      }
    },
    '/api/tasks/statistics': {
      get: {
        summary: 'Get task statistics for current user',
        tags: ['Tasks'],
        security: [{ bearerAuth: [] }],
        responses: {
          '200': {
            description: 'Task statistics retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/TaskStatistics'
                }
              }
            }
          },
          '401': {
            $ref: '#/components/responses/UnauthorizedError'
          }
        }
      }
    },
    '/api/tasks': {
      get: {
        summary: 'Get all tasks for current user',
        tags: ['Tasks'],
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            in: 'query',
            name: 'page',
            schema: {
              type: 'integer',
              minimum: 1,
              default: 1
            },
            description: 'Page number for pagination'
          },
          {
            in: 'query',
            name: 'limit',
            schema: {
              type: 'integer',
              minimum: 1,
              maximum: 100,
              default: 10
            },
            description: 'Number of tasks per page'
          },
          {
            in: 'query',
            name: 'completed',
            schema: {
              type: 'boolean'
            },
            description: 'Filter by completion status'
          },
          {
            in: 'query',
            name: 'search',
            schema: {
              type: 'string'
            },
            description: 'Search in title and description'
          }
        ],
        responses: {
          '200': {
            description: 'Tasks retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    tasks: {
                      type: 'array',
                      items: {
                        $ref: '#/components/schemas/Task'
                      }
                    },
                    pagination: {
                      type: 'object',
                      properties: {
                        page: {
                          type: 'number',
                          example: 1
                        },
                        limit: {
                          type: 'number',
                          example: 10
                        },
                        total: {
                          type: 'number',
                          example: 25
                        },
                        pages: {
                          type: 'number',
                          example: 3
                        }
                      }
                    }
                  }
                }
              }
            }
          },
          '401': {
            $ref: '#/components/responses/UnauthorizedError'
          }
        }
      },
      post: {
        summary: 'Create a new task',
        tags: ['Tasks'],
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/CreateTaskRequest'
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'Task created successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Task'
                }
              }
            }
          },
          '400': {
            $ref: '#/components/responses/ValidationError'
          },
          '401': {
            $ref: '#/components/responses/UnauthorizedError'
          }
        }
      }
    },
    '/api/tasks/{id}': {
      get: {
        summary: 'Get a specific task by ID',
        tags: ['Tasks'],
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            in: 'path',
            name: 'id',
            required: true,
            schema: {
              type: 'string'
            },
            description: 'Task ID'
          }
        ],
        responses: {
          '200': {
            description: 'Task retrieved successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Task'
                }
              }
            }
          },
          '401': {
            $ref: '#/components/responses/UnauthorizedError'
          },
          '404': {
            $ref: '#/components/responses/NotFoundError'
          }
        }
      },
      put: {
        summary: 'Update a specific task',
        tags: ['Tasks'],
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            in: 'path',
            name: 'id',
            required: true,
            schema: {
              type: 'string'
            },
            description: 'Task ID'
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/UpdateTaskRequest'
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'Task updated successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Task'
                }
              }
            }
          },
          '400': {
            $ref: '#/components/responses/ValidationError'
          },
          '401': {
            $ref: '#/components/responses/UnauthorizedError'
          },
          '404': {
            $ref: '#/components/responses/NotFoundError'
          }
        }
      },
      delete: {
        summary: 'Delete a specific task',
        tags: ['Tasks'],
        security: [{ bearerAuth: [] }],
        parameters: [
          {
            in: 'path',
            name: 'id',
            required: true,
            schema: {
              type: 'string'
            },
            description: 'Task ID'
          }
        ],
        responses: {
          '200': {
            description: 'Task deleted successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    message: {
                      type: 'string',
                      example: 'Task deleted successfully'
                    }
                  }
                }
              }
            }
          },
          '401': {
            $ref: '#/components/responses/UnauthorizedError'
          },
          '404': {
            $ref: '#/components/responses/NotFoundError'
          }
        }
      }
    }
  }
};