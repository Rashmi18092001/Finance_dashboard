export default {
  openapi: '3.0.0',
  info: {
    title: 'Finance Data Processing and Access Control Backend',
    version: '1.0.0',
    description: 'API documentation for Finance Data Processing and Access Control Backend'
  },
  servers: [
    {
      url: 'http://localhost:8000/'
    }
  ],
  tags: [
    { name: 'Admin', description: 'Admin related endpoints' },
    { name: 'Category', description: 'Category related endpoints' },
    { name: 'User', description: 'User related endpoints' },
    { name: 'Finance Records', description: 'Finance records related endpoints' },
    { name: 'Summary', description: 'Summary related endpoints' },
  ],
   paths: {
    '/api/v1/admin/register_admin': {
      post: {
        tags: ['Admin'],
        summary: 'Register Admin',
        description: 'Registers a new admin user. Role is automatically set to admin.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { 
                    type: 'string', 
                    example: 'Admin User' 
                  },
                  email: { 
                    type: 'string', 
                    example: 'admin@gmail.com' 
                  },
                  password: { 
                    type: 'string', 
                    example: 'Pass@123' 
                  },
                  status: { 
                    type: 'string', 
                    example: 'active',
                    enum: ['active', 'inactive']
                  }
                },
                required: ['name', 'email', 'password', 'status']
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'Admin registered successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: {
                      type: 'object',
                      properties: {
                        _id: { type: 'string', example: '64f1a2b3c4d5e6f7890abcde' },
                        name: { type: 'string', example: 'Admin User' },
                        email: { type: 'string', example: 'admin@gmail.com' },
                        role: { type: 'string', example: 'admin' },
                        status: { type: 'string', example: 'active' }
                      }
                    },
                    message: { 
                      type: 'string', 
                      example: 'User registered successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: {
                      _id: '64f1a2b3c4d5e6f7890abcde',
                      name: 'Admin User',
                      email: 'admin@gmail.com',
                      role: 'admin',
                      status: 'active'
                    },
                    message: 'User registered successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Validation error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'All fields are required' 
                    }
                  }
                }
              }
            }
          },
          '409': {
            description: 'Admin already exists',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Admin with email already exists' 
                    }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Something went wrong while registering user' 
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/admin/admin_change_status': {
      patch: {
        tags: ['Admin'],
        summary: 'Change Admin Status',
        description: 'Toggles admin status between active and inactive using admin ID.',
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  admin_id: { 
                    type: 'string', 
                    example: '64f1a2b3c4d5e6f7890abcde' 
                  }
                },
                required: ['admin_id']
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'Status updated successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: { 
                      type: 'object',
                      example: {}
                    },
                    message: { 
                      type: 'string', 
                      example: 'Status updated successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: {},
                    message: 'Status updated successfully'
                  }
                }
              }
            }
          },
          '404': {
            description: 'Admin not found / ID missing',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Admin id is required / Admin not found' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Internal server error' 
                    }
                  }
                }
              }
            }
          }
        }
      }
    },

    '/api/v1/admin/add_category': {
      post: {
        tags: ['Category'],
        summary: 'Add Category',
        description: 'Creates a new category with name and description.',
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { 
                    type: 'string', 
                    example: 'Food' 
                  },
                  description: { 
                    type: 'string', 
                    example: 'Expenses related to food and dining' 
                  }
                },
                required: ['name', 'description']
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'Category added successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: {
                      type: 'object',
                      properties: {
                        _id: { type: 'string', example: '64f1a2b3c4d5e6f7890ab123' },
                        name: { type: 'string', example: 'Food' },
                        description: { type: 'string', example: 'Expenses related to food and dining' },
                        isDeleted: { type: 'boolean', example: false }
                      }
                    },
                    message: { 
                      type: 'string', 
                      example: 'Category added successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: {
                      _id: '64f1a2b3c4d5e6f7890ab123',
                      name: 'Food',
                      description: 'Expenses related to food and dining',
                      isDeleted: false
                    },
                    message: 'Category added successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Validation error / Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'All fields are required / User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Something went wrong while adding category' 
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/admin/edit_category': {
      patch: {
        tags: ['Category'],
        summary: 'Edit Category',
        description: 'Updates an existing category using category ID passed as query parameter.',
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: 'category_id',
            in: 'query',
            required: true,
            schema: {
              type: 'string',
              example: '64f1a2b3c4d5e6f7890ab123'
            },
            description: 'ID of the category to update'
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { 
                    type: 'string', 
                    example: 'Travel' 
                  },
                  description: { 
                    type: 'string', 
                    example: 'Expenses related to travel' 
                  }
                },
                required: ['name', 'description']
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'Category edited successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: {
                      type: 'object',
                      properties: {
                        _id: { type: 'string', example: '64f1a2b3c4d5e6f7890ab123' },
                        name: { type: 'string', example: 'Travel' },
                        description: { type: 'string', example: 'Expenses related to travel' },
                        isDeleted: { type: 'boolean', example: false }
                      }
                    },
                    message: { 
                      type: 'string', 
                      example: 'Category edited successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: {
                      _id: '64f1a2b3c4d5e6f7890ab123',
                      name: 'Travel',
                      description: 'Expenses related to travel',
                      isDeleted: false
                    },
                    message: 'Category edited successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '404': {
            description: 'Category ID missing / not found',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Category id is required' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Internal server error' 
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/admin/delete_category': {
      delete: {
        tags: ['Category'],
        summary: 'Delete Category',
        description: 'Deletes a category using category ID passed as query parameter.',
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: 'category_id',
            in: 'query',
            required: true,
            schema: {
              type: 'string',
              example: '64f1a2b3c4d5e6f7890ab123'
            },
            description: 'ID of the category to delete'
          }
        ],
        responses: {
          '200': {
            description: 'Category deleted successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: { 
                      type: 'object',
                      example: {}
                    },
                    message: { 
                      type: 'string', 
                      example: 'Category deleted successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: {},
                    message: 'Category deleted successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '404': {
            description: 'Category ID missing',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Category id is required' 
                    }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Deletion failed',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Something went wrong while deleting category' 
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/admin/fetch_single_category': {
      get: {
        tags: ['Category'],
        summary: 'Get Single Category',
        description: 'Fetches a single category using category ID passed as query parameter.',
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: 'category_id',
            in: 'query',
            required: true,
            schema: {
              type: 'string',
              example: '64f1a2b3c4d5e6f7890ab123'
            },
            description: 'ID of the category to fetch'
          }
        ],
        responses: {
          '200': {
            description: 'Category fetched successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: {
                      type: 'object',
                      properties: {
                        _id: { type: 'string', example: '64f1a2b3c4d5e6f7890ab123' },
                        name: { type: 'string', example: 'Food' },
                        description: { type: 'string', example: 'Expenses related to food' },
                        isDeleted: { type: 'boolean', example: false }
                      }
                    },
                    message: { 
                      type: 'string', 
                      example: 'Category fetched successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: {
                      _id: '64f1a2b3c4d5e6f7890ab123',
                      name: 'Food',
                      description: 'Expenses related to food',
                      isDeleted: false
                    },
                    message: 'Category fetched successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '404': {
            description: 'Category ID missing',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Category id is required' 
                    }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Category not found',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Category not found' 
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/admin/fetch_all_categories': {
      get: {
        tags: ['Category'],
        summary: 'Get All Categories',
        description: 'Fetches all categories with pagination support.',
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: 'page',
            in: 'query',
            required: false,
            schema: {
              type: 'number',
              example: 1
            },
            description: 'Page number for pagination (default: 1)'
          },
           {
            name: 'search',
            in: 'query',
            required: true,
            schema: {
              type: 'string',
              example: 'Food'
            },
            description: 'Name of the category to fetch'
          }
        ],
        responses: {
          '200': {
            description: 'Categories fetched successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: {
                      type: 'object',
                      properties: {
                        records: {
                          type: 'array',
                          items: {
                            type: 'object',
                            properties: {
                              _id: { type: 'string', example: '64f1a2b3c4d5e6f7890ab123' },
                              name: { type: 'string', example: 'Food' },
                              description: { type: 'string', example: 'Expenses related to food' },
                              isDeleted: { type: 'boolean', example: false }
                            }
                          }
                        },
                        total_records: { type: 'number', example: 15 },
                        total_pages: { type: 'number', example: 2 }
                      }
                    },
                    message: { 
                      type: 'string', 
                      example: 'Categories fetched successfully' 
                    },
                    success: {
                      type: 'boolean',
                      example: true
                    }
                  }
                },
                example: {
                  statusCode: 200,
                  data: {
                    records: [
                      {
                        _id: '64f1a2b3c4d5e6f7890ab123',
                        name: 'Food',
                        description: 'Expenses related to food',
                        isDeleted: false
                      },
                      {
                        _id: '64f1a2b3c4d5e6f7890ab124',
                        name: 'Travel',
                        description: 'Expenses related to travel',
                        isDeleted: false
                      }
                    ],
                    total_records: 50,
                    total_pages: 3
                  },
                  message: 'Categories fetched successfully',
                  success: true
                }
              }
            }
          },
          '400': {
            description: 'Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Internal server error' 
                    }
                  }
                }
              }
            }
          }
        }
      }
    },

    '/api/v1/users/register': {
      post: {
        tags: ['User'],
        summary: 'Register User',
        description: 'Registers a new user with name, email, password, role, and status.',
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string', example: 'Alex Pedro' },
                  email: { type: 'string', example: 'alex@gmail.com' },
                  password: { type: 'string', example: 'Pass@123' },
                  role: { 
                    type: 'string', 
                    example: 'admin', 
                    enum: ['viewer', 'analyst'] 
                  },
                  status: { 
                    type: 'string', 
                    example: 'active', 
                    enum: ['active', 'inactive'] 
                  }
                },
                required: ['name', 'email', 'password', 'role', 'status']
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
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: {
                      type: 'object',
                      properties: {
                        _id: { type: 'string', example: '64f1a2b3c4d5e6f7890abcde' },
                        name: { type: 'string', example: 'Alex Pedro' },
                        email: { type: 'string', example: 'alex@gmail.com' },
                        role: { type: 'string', example: 'admin' },
                        status: { type: 'string', example: 'active' }
                      }
                    },
                    message: { type: 'string', example: 'User registered successfully' }
                  },
                  example: {
                    statusCode: 200,
                    data: {
                      _id: '64f1a2b3c4d5e6f7890abcde',
                      name: 'Alex Pedro',
                      email: 'alex@gmail.com',
                      role: 'admin',
                      status: 'active'
                    },
                    message: 'User registered successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Validation error / Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'All fields are required / User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '409': {
            description: 'User already exists',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'User with email already exists' 
                    }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Something went wrong while registering user' 
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/users/login': {
      post: {
        tags: ['User'],
        summary: 'Login User',
        description: 'Authenticates a user and returns access and refresh tokens along with user details.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: { type: 'string', example: 'alex@gmail.com' },
                  password: { type: 'string', example: 'Pass@123' }
                },
                required: ['email', 'password']
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'User logged in successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: {
                      type: 'object',
                      properties: {
                        user: {
                          type: 'object',
                          properties: {
                            _id: { type: 'string', example: '64f1a2b3c4d5e6f7890abcde' },
                            name: { type: 'string', example: 'Alex Pedro' },
                            email: { type: 'string', example: 'alex@gmail.com' },
                            role: { type: 'string', example: 'admin' },
                            status: { type: 'string', example: 'active' }
                          }
                        },
                        accessToken: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVC...' },
                        refreshToken: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVC...' }
                      }
                    },
                    message: { type: 'string', example: 'User logged in successfully' }
                  },
                  example: {
                    statusCode: 200,
                    data: {
                      user: {
                        _id: '64f1a2b3c4d5e6f7890abcde',
                        name: 'Alex Pedro',
                        email: 'alex@gmail.com',
                        role: 'admin',
                        status: 'active'
                      },
                      accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVC...',
                      refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVC...'
                    },
                    message: 'User logged in successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'User is inactive' }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Invalid credentials',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Invalid user credentials' }
                  }
                }
              }
            }
          },
          '404': {
            description: 'User not found / missing fields',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Email and password is required / User does not exist' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/users/logout': {
      post: {
        tags: ['User'],
        summary: 'Logout User',
        description: 'Logs out the authenticated user by clearing access and refresh tokens and removing refresh token from database.',
        security: [
          {
            bearerAuth: []
          }
        ],
        responses: {
          '200': {
            description: 'User logged out successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: { 
                      type: 'object', 
                      example: {} 
                    },
                    message: { 
                      type: 'string', 
                      example: 'User logged out successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: {},
                    message: 'User logged out successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'User is inactive' }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized / invalid token',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/users/refreshToken': {
      post: {
        tags: ['User'],
        summary: 'Refresh Access Token',
        description: 'Generates a new access token using a valid refresh token. Refresh token can be sent via cookies or request body.',
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          required: false,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  refreshToken: { 
                    type: 'string', 
                    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVC...' 
                  }
                }
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'Access token refreshed successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: { 
                      type: 'object', 
                      example: {} 
                    },
                    message: { 
                      type: 'string', 
                      example: 'Access token refreshed successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: {},
                    message: 'Access token refreshed successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'User is inactive' }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized / invalid or expired refresh token',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Unauthorized Access / Invalid refresh token / Refresh token is expired or used' 
                    }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/users/changePassword': {
      patch: {
        tags: ['User'],
        summary: 'Change Password',
        description: 'Allows an authenticated user to change their password by providing the old password and a new password.',
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  oldpassword: { 
                    type: 'string', 
                    example: 'OldPass@123' 
                  },
                  newPassword: { 
                    type: 'string', 
                    example: 'NewPass@123' 
                  }
                },
                required: ['oldpassword', 'newPassword']
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'Password changed successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: { 
                      type: 'object', 
                      example: {} 
                    },
                    message: { 
                      type: 'string', 
                      example: 'Password changed successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: {},
                    message: 'Password changed successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Invalid old password / Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Invalid old password / User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Missing fields',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'All fields are required' 
                    }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/users/changeUserDetails': {
      patch: {
        tags: ['User'],
        summary: 'Change User Details',
        description: 'Allows an authenticated user to update their email, name, role, and status.',
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: { 
                    type: 'string', 
                    example: 'alex@gmail.com' 
                  },
                  name: { 
                    type: 'string', 
                    example: 'Alex Pedro' 
                  },
                  role: { 
                    type: 'string', 
                    example: 'admin',
                    enum: ['viewer', 'analyst', 'admin']
                  },
                  status: { 
                    type: 'string', 
                    example: 'active',
                    enum: ['active', 'inactive']
                  }
                },
                required: ['email', 'name', 'role', 'status']
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'User details updated successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: {
                      type: 'object',
                      properties: {
                        _id: { type: 'string', example: '64f1a2b3c4d5e6f7890abcde' },
                        name: { type: 'string', example: 'Alex Pedro' },
                        email: { type: 'string', example: 'alex@gmail.com' },
                        role: { type: 'string', example: 'admin' },
                        status: { type: 'string', example: 'active' }
                      }
                    },
                    message: { 
                      type: 'string', 
                      example: 'User details changed successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: {
                      _id: '64f1a2b3c4d5e6f7890abcde',
                      name: 'Alex Pedro',
                      email: 'alex@gmail.com',
                      role: 'admin',
                      status: 'active'
                    },
                    message: 'User details changed successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Validation error / Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'All fields are required / User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/users/deleteUser': {
      delete: {
        tags: ['User'],
        summary: 'Delete User',
        description: 'Deletes a user by marking them as deleted (soft delete using isDeleted flag).',
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  user_id: { 
                    type: 'string', 
                    example: '64f1a2b3c4d5e6f7890abcde' 
                  }
                },
                required: ['user_id']
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'User deleted successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: { 
                      type: 'object', 
                      example: {} 
                    },
                    message: { 
                      type: 'string', 
                      example: 'User deleted successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: {},
                    message: 'User deleted successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Validation error/ Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '404': {
            description: 'User not found',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'User does not exist' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/users/getUsersList': {
      get: {
        tags: ['User'],
        summary: 'Get Users List',
        description: 'Fetches a paginated list of users. Optionally filters users by role.',
        security: [
          {
            bearerAuth: []
          }
        ],

        parameters: [
          {
            name: 'page',
            in: 'query',
            required: false,
            schema: {
              type: 'integer',
              example: 1,
              default: 1
            },
            description: 'Page number for pagination'
          },
          {
            name: 'role',
            in: 'query',
            required: false,
            schema: {
              type: 'string',
              enum: ['viewer', 'analyst'],
              example: 'admin'
            },
            description: 'Filter users by role'
          },
          {
            name: 'search',
            in: 'query',
            required: false,
            schema: {
              type: 'string',
              example: 'Alex'
            },
            description: 'Filter users by name or email'
          }
        ],

        responses: {
          '200': {
            description: 'Users fetched successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: {
                      type: 'object',
                      properties: {
                        records: {
                          type: 'array',
                          items: {
                            type: 'object',
                            properties: {
                              _id: { type: 'string', example: '64f1a2b3c4d5e6f7890abcde' },
                              name: { type: 'string', example: 'Alex Pedro' },
                              email: { type: 'string', example: 'alex@gmail.com' },
                              role: { type: 'string', example: 'admin' },
                              status: { type: 'string', example: 'active' }
                            }
                          }
                        },
                        total_records: { type: 'number', example: 5 },
                        total_pages: { type: 'number', example: 1 }
                      }
                    },
                    message: { 
                      type: 'string', 
                      example: 'Categories fetched successfully' 
                    },
                    success: {
                      type: 'boolean',
                      example: true
                    }
                  }
                }
              }
            }
          },
          '400': {
            description: 'Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/users/getSingleUser': {
      get: {
        tags: ['User'],
        summary: 'Get Single User',
        description: 'Fetches details of a single user by user ID.',
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: 'user_id',
            in: 'query',
            required: true,
            schema: {
              type: 'string'
            },
            description: 'Unique ID of the user',
            example: '64f1a2b3c4d5e6f7890abcde'
          }
        ],
        responses: {
          '200': {
            description: 'User fetched successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: {
                      type: 'object',
                      properties: {
                        _id: { type: 'string', example: '64f1a2b3c4d5e6f7890abcde' },
                        name: { type: 'string', example: 'Alex Pedro' },
                        email: { type: 'string', example: 'alex@gmail.com' },
                        role: { type: 'string', example: 'admin' },
                        status: { type: 'string', example: 'active' }
                      }
                    },
                    message: { 
                      type: 'string', 
                      example: 'User fetched successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: {
                      _id: '64f1a2b3c4d5e6f7890abcde',
                      name: 'Alex Pedro',
                      email: 'alex@gmail.com',
                      role: 'admin',
                      status: 'active'
                    },
                    message: 'User fetched successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Invalid request',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Invalid request parameters' }
                  }
                }
              }
            }
          },
          '404': {
            description: 'User ID missing or not found',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'User id is required / User not found' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/users/changeStatus': {
      patch: {
        tags: ['User'],
        summary: 'Change User Status',
        description: 'Toggles the status of a user between active and inactive.',
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  user_id: { 
                    type: 'string', 
                    example: '64f1a2b3c4d5e6f7890abcde' 
                  }
                },
                required: ['user_id']
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'Status updated successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: { 
                      type: 'object', 
                      example: {} 
                    },
                    message: { 
                      type: 'string', 
                      example: 'Status updated successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: {},
                    message: 'Status updated successfully'
                  }
                }
              }
            }
          },         
          '400': {
            description: 'Validation error / Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'All fields are required / User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '404': {
            description: 'User ID missing or user not found',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'User id is required / User not found' 
                    }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },

    '/api/v1/records/addRecord': {
      post: {
        tags: ['Finance Records'],
        summary: 'Add Finance Record',
        description: 'Creates a new financial record with amount, type, category, date, and description.',
        security: [
          {
            bearerAuth: []
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  amount: { 
                    type: 'number', 
                    example: 5000 
                  },
                  type: { 
                    type: 'string', 
                    example: 'expense',
                    enum: ['income', 'expense']
                  },
                  category: { 
                    type: 'string', 
                    example: '69d26e676c5607f0ae361321' 
                  },
                  date: { 
                    type: 'string', 
                    format: 'date',
                    example: '2026-04-03' 
                  },
                  description: { 
                    type: 'string', 
                    example: 'Dinner at restaurant' 
                  }
                },
                required: ['amount', 'type', 'category', 'date', 'description']
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'Record added successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: {
                      type: 'object',
                      properties: {
                        _id: { type: 'string', example: '64f1a2b3c4d5e6f7890abcd1' },
                        amount: { type: 'number', example: 5000 },
                        type: { type: 'string', example: 'expense' },
                        category: { type: 'string', example: '69d26e676c5607f0ae361321' },
                        date: { type: 'string', example: '2026-04-03' },
                        description: { type: 'string', example: 'Dinner at restaurant' }
                      }
                    },
                    message: { 
                      type: 'string', 
                      example: 'Record added successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: {
                      _id: '64f1a2b3c4d5e6f7890abcd1',
                      amount: 5000,
                      type: 'expense',
                      category: '69d26e676c5607f0ae361321',
                      date: '2026-04-03',
                      description: 'Dinner at restaurant'
                    },
                    message: 'Record added successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Validation error / Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'All fields are required / User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Something went wrong while registering record' 
                    }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/records/editRecord': {
      patch: {
        tags: ['Finance Records'],
        summary: 'Edit Finance Record',
        description: 'Updates an existing financial record by record ID.',
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: 'recordId',
            in: 'query',
            required: true,
            schema: {
              type: 'string'
            },
            description: 'Unique ID of the record',
            example: '64f1a2b3c4d5e6f7890abcd1'
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  amount: { 
                    type: 'number', 
                    example: 6000 
                  },
                  type: { 
                    type: 'string', 
                    example: 'expense',
                    enum: ['income', 'expense']
                  },
                  category: { 
                    type: 'string', 
                    example: '69d26e676c5607f0ae361321' 
                  },
                  date: { 
                    type: 'string', 
                    format: 'date',
                    example: '2026-04-03' 
                  },
                  description: { 
                    type: 'string', 
                    example: 'Updated dinner expense' 
                  }
                },
                required: ['amount', 'type', 'category', 'date', 'description']
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'Record edited successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: {
                      type: 'object',
                      properties: {
                        _id: { type: 'string', example: '64f1a2b3c4d5e6f7890abcd1' },
                        amount: { type: 'number', example: 6000 },
                        type: { type: 'string', example: 'expense' },
                        category: { type: 'string', example: '69d26e676c5607f0ae361321' },
                        date: { type: 'string', example: '2026-04-03' },
                        description: { type: 'string', example: 'Updated dinner expense' }
                      }
                    },
                    message: { 
                      type: 'string', 
                      example: 'Record edited successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: {
                      _id: '64f1a2b3c4d5e6f7890abcd1',
                      amount: 6000,
                      type: 'expense',
                      category: '69d26e676c5607f0ae361321',
                      date: '2026-04-03',
                      description: 'Updated dinner expense'
                    },
                    message: 'Record edited successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Validation error / Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'All fields are required / User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '404': {
            description: 'Record ID missing or not found',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Record id is required / Record not found' 
                    }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/records/deleteRecord': {
      delete: {
        tags: ['Finance Records'],
        summary: 'Delete Finance Record',
        description: 'Deletes a finance record by marking it as deleted (soft delete using isDeleted flag).',
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: 'recordId',
            in: 'query',
            required: true,
            schema: {
              type: 'string'
            },
            description: 'Unique ID of the record',
            example: '64f1a2b3c4d5e6f7890abcd1'
          }
        ],
        responses: {
          '200': {
            description: 'Record deleted successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: { 
                      type: 'object', 
                      example: {} 
                    },
                    message: { 
                      type: 'string', 
                      example: 'Record deleted successfuly' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: {},
                    message: 'Record deleted successfuly'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Validation error / Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'All fields are required / User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },          
          '404': {
            description: 'Record ID missing or not found',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Record id is required / Record not found' 
                    }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/records/fetchSingleRecord': {
      get: {
        tags: ['Finance Records'],
        summary: 'Get Single Finance Record',
        description: 'Fetches a single finance record by record ID.',
        security: [
          {
            bearerAuth: []
          }
        ],
        parameters: [
          {
            name: 'recordId',
            in: 'query',
            required: true,
            schema: {
              type: 'string'
            },
            description: 'Unique ID of the record',
            example: '64f1a2b3c4d5e6f7890abcd1'
          }
        ],
        responses: {
          '200': {
            description: 'Record fetched successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          _id: { type: 'string', example: '64f1a2b3c4d5e6f7890abcd1' },
                          amount: { type: 'number', example: 5000 },
                          type: { type: 'string', example: 'expense' },
                          category: { type: 'string', example: '69d26e676c5607f0ae361321' },
                          date: { type: 'string', example: '2026-04-03' },
                          description: { type: 'string', example: 'Dinner expense' }
                        }
                      }
                    },
                    message: { 
                      type: 'string', 
                      example: 'Record fetched successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: [
                      {
                        _id: '64f1a2b3c4d5e6f7890abcd1',
                        amount: 5000,
                        type: 'expense',
                        category: '69d26e676c5607f0ae361321',
                        date: '2026-04-03',
                        description: 'Dinner expense'
                      }
                    ],
                    message: 'Record fetched successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Validation error / Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'All fields are required / User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '404': {
            description: 'Record ID missing or not found',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'Record id is required / Record does not exist' 
                    }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },
   '/api/v1/records/fetchRecords': {
      get: {
        tags: ['Finance Records'],
        summary: 'Get Finance Records',
        description: 'Fetches a paginated list of finance records with optional filters for category, date, and type.',
        security: [
          {
            bearerAuth: []
          }
        ],

        parameters: [
          {
            name: 'category',
            in: 'query',
            required: false,
            schema: {
              type: 'string',
              example: '69d270083cd54efee9f222a0'
            },
            description: 'Filter by category id'
          },
          {
            name: 'date',
            in: 'query',
            required: false,
            schema: {
              type: 'string',
              example: '2026-04'
            },
            description: 'Filter by month (YYYY-MM)'
          },
          {
            name: 'type',
            in: 'query',
            required: false,
            schema: {
              type: 'string',
              enum: ['income', 'expense'],
              example: 'expense'
            },
            description: 'Filter by record type'
          },
          {
            name: 'page',
            in: 'query',
            required: false,
            schema: {
              type: 'integer',
              example: 1,
              default: 1
            },
            description: 'Page number for pagination'
          }
        ],

        responses: {
          '200': {
            description: 'Categories fetched successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: {
                      type: 'object',
                      properties: {
                        records: {
                          type: 'array',
                          items: {
                            type: 'object',
                            properties: {
                              _id: { type: 'string', example: '64f1a2b3c4d5e6f7890ab123' },
                              name: { type: 'string', example: 'Food' },
                              description: { type: 'string', example: 'Expenses related to food' },
                              isDeleted: { type: 'boolean', example: false }
                            }
                          }
                        },
                        total_records: { type: 'number', example: 15 },
                        total_pages: { type: 'number', example: 1 }
                      }
                    },
                    message: { 
                      type: 'string', 
                      example: 'Categories fetched successfully' 
                    },
                    success: {
                      type: 'boolean',
                      example: true
                    }
                  }
                },
                example: {
                  statusCode: 200,
                  data: {
                    records: [
                      {
                        _id: '64f1a2b3c4d5e6f7890ab123',
                        name: 'Food',
                        description: 'Expenses related to food',
                        isDeleted: false
                      },
                      {
                        _id: '64f1a2b3c4d5e6f7890ab124',
                        name: 'Travel',
                        description: 'Expenses related to travel',
                        isDeleted: false
                      }
                    ],
                    total_records: 50,
                    total_pages: 3
                  },
                  message: 'Categories fetched successfully',
                  success: true
                }
              }
            }
          },
          '400': {
            description: 'Validation error / Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'All fields are required / User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },

    '/api/v1/summary/totalIncome': {
      get: {
        tags: ['Summary'],
        summary: 'Get Total Income',
        description: 'Calculates and returns the total income from all non-deleted income records.',
        security: [
          {
            bearerAuth: []
          }
        ],
        responses: {
          '200': {
            description: 'Total income fetched successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: { 
                      type: 'number', 
                      example: 25000 
                    },
                    message: { 
                      type: 'string', 
                      example: 'Total income fetched successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: 25000,
                    message: 'Total income fetched successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/summary/totalExpense': {
      get: {
        tags: ['Summary'],
        summary: 'Get Total Expense',
        description: 'Calculates and returns the total expense from all non-deleted expense records.',
        security: [
          {
            bearerAuth: []
          }
        ],
        responses: {
          '200': {
            description: 'Total expense fetched successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: { 
                      type: 'number', 
                      example: 18000 
                    },
                    message: { 
                      type: 'string', 
                      example: 'Total expense fetched successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: 18000,
                    message: 'Total expense fetched successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'All fields are required / User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/summary/netBalance': {
      get: {
        tags: ['Summary'],
        summary: 'Get Net Balance',
        description: 'Calculates and returns the net balance (total income - total expense) from all non-deleted records.',
        security: [
          {
            bearerAuth: []
          }
        ],
        responses: {
          '200': {
            description: 'Net balance fetched successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: { 
                      type: 'number', 
                      example: 7000 
                    },
                    message: { 
                      type: 'string', 
                      example: 'Net Balance fetched successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: 7000,
                    message: 'Net Balance fetched successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'All fields are required / User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/summary/categoryWiseTotal': {
      get: {
        tags: ['Summary'],
        summary: 'Get Category Wise Total',
        description: 'Calculates and returns total amount grouped by each category from all records.',
        security: [
          {
            bearerAuth: []
          }
        ],
        responses: {
          '200': {
            description: 'Category wise total fetched successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: { 
                      type: 'object',
                      additionalProperties: {
                        type: 'number'
                      },
                      example: {
                        Food: 5000,
                        Travel: 12000,
                        Salary: 30000
                      }
                    },
                    message: { 
                      type: 'string', 
                      example: 'Category wise total fetched successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: {
                      Food: 5000,
                      Travel: 12000,
                      Salary: 30000
                    },
                    message: 'Category wise total fetched successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'All fields are required / User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/v1/summary/recentActivity': {
      get: {
        tags: ['Summary'],
        summary: 'Get Recent Activity',
        description: 'Fetches the most recent finance records (latest 10 records).',
        security: [
          {
            bearerAuth: []
          }
        ],
        responses: {
          '200': {
            description: 'Recent activity fetched successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: {
                      type: 'array',
                      items: {
                        type: 'object',
                        properties: {
                          _id: { type: 'string', example: '64f1a2b3c4d5e6f7890abcd1' },
                          amount: { type: 'number', example: 5000 },
                          type: { type: 'string', example: 'expense' },
                          category: { type: 'string', example: '69d26e676c5607f0ae361321' },
                          date: { type: 'string', example: '2026-04-03' },
                          description: { type: 'string', example: 'Dinner expense' }
                        }
                      }
                    },
                    message: { 
                      type: 'string', 
                      example: 'Recent Activity fetched successfully' 
                    }
                  },
                  example: {
                    statusCode: 200,
                    data: [
                      {
                        _id: '64f1a2b3c4d5e6f7890abcd2',
                        amount: 20000,
                        type: 'income',
                        category: '69d26e676c5607f0ae361321',
                        date: '2026-04-02',
                        description: 'Monthly salary'
                      },
                      {
                        _id: '64f1a2b3c4d5e6f7890abcd1',
                        amount: 5000,
                        type: 'expense',
                        category: '69d26e676c5607f0ae36132e',
                        date: '2026-04-03',
                        description: 'Dinner expense'
                      }
                    ],
                    message: 'Recent Activity fetched successfully'
                  }
                }
              }
            }
          },
          '400': {
            description: 'Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'All fields are required / User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    },
   '/api/v1/summary/viewTrends': {
      get: {
        tags: ['Summary'],
        summary: 'View Financial Trends',
        description: 'Returns aggregated income and expense trends based on the selected type (monthly or weekly).',
        security: [
          {
            bearerAuth: []
          }
        ],

        parameters: [
          {
            name: 'type',
            in: 'query',
            required: true,
            schema: {
              type: 'string',
              enum: ['monthly', 'weekly'],
              example: 'monthly'
            },
            description: 'Type of trend aggregation (monthly or weekly)'
          }
        ],

        responses: {
          '200': {
            description: 'Trends fetched successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    statusCode: { type: 'number', example: 200 },
                    data: { 
                      type: 'object',
                      additionalProperties: {
                        type: 'object',
                        properties: {
                          income: { type: 'number', example: 20000 },
                          expense: { type: 'number', example: 15000 }
                        }
                      },
                      example: {
                        "2026-4": { income: 30000, expense: 15000 },
                        "2026-Week14": { income: 10000, expense: 5000 }
                      }
                    },
                    message: { 
                      type: 'string', 
                      example: 'Trends fetched successfully' 
                    }
                  }
                }
              }
            }
          },
          '400': {
            description: 'Inactive user',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { 
                      type: 'string', 
                      example: 'User is inactive' 
                    }
                  }
                }
              }
            }
          },
          '401': {
            description: 'Unauthorized',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Unauthorized access' }
                  }
                }
              }
            }
          },
          '500': {
            description: 'Internal server error',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'boolean', example: false },
                    message: { type: 'string', example: 'Internal server error' }
                  }
                }
              }
            }
          }
        }
      }
    }

   },

  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      }
    },
  },
};



