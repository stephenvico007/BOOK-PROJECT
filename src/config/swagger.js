
import swaggerJsdoc from "swagger-jsdoc";

const options = {
    definition: {
        openapi: "3.0.0",

        info: {
            title: "Christy & Victor Udoh Foundation API",
            version: "1.0.0",
            description:
                "API for managing book donations, inventory, beneficiaries and book distributions for the Christy & Victor Udoh Foundation."
        },

        servers: [
            {
                url: "http://localhost:5000",
                description: "Local development server"
            }
        ],

        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT"
                }
            }
        },

        paths: {
            // =========================
            // AUTH
            // =========================

            "/api/auth/register": {
                post: {
                    summary: "Register a new user",
                    tags: ["Auth"],

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: [
                                        "name",
                                        "email",
                                        "password",
                                        "phone"
                                    ],
                                    properties: {
                                        name: {
                                            type: "string",
                                            example: "Test Staff"
                                        },
                                        email: {
                                            type: "string",
                                            format: "email",
                                            example: "teststaff@example.com"
                                        },
                                        password: {
                                            type: "string",
                                            format: "password",
                                            example: "TestPassword123"
                                        },
                                        phone: {
                                            type: "string",
                                            example: "08012345678"
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        201: {
                            description: "User registered successfully"
                        },
                        400: {
                            description: "Invalid registration data"
                        },
                        409: {
                            description: "User with this email already exists"
                        }
                    }
                }
            },

            "/api/auth/login": {
                post: {
                    summary: "Login user",
                    tags: ["Auth"],

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: ["email", "password"],
                                    properties: {
                                        email: {
                                            type: "string",
                                            format: "email",
                                            example: "teststaff@example.com"
                                        },
                                        password: {
                                            type: "string",
                                            format: "password",
                                            example: "TestPassword123"
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        200: {
                            description: "Login successful"
                        },
                        400: {
                            description: "Invalid request"
                        },
                        401: {
                            description: "Invalid email or password"
                        }
                    }
                }
            },

            "/api/auth/profile": {
                get: {
                    summary: "Get current user profile",
                    tags: ["Auth"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    responses: {
                        200: {
                            description: "Profile retrieved successfully"
                        },
                        401: {
                            description: "Authentication required"
                        }
                    }
                }
            },

            "/api/auth/admin-test": {
                get: {
                    summary: "Test admin access",
                    tags: ["Auth"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    responses: {
                        200: {
                            description: "Admin access granted"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Access denied"
                        }
                    }
                }
            },

            // =========================
            // USERS
            // =========================

            "/api/users": {
                get: {
                    summary: "Get all users",
                    tags: ["Users"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    responses: {
                        200: {
                            description: "Users retrieved successfully"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Admin access required"
                        }
                    }
                }
            },

            "/api/users/{id}": {
                get: {
                    summary: "Get user by ID",
                    tags: ["Users"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    responses: {
                        200: {
                            description: "User retrieved successfully"
                        },
                        400: {
                            description: "Invalid user ID"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Admin access required"
                        },
                        404: {
                            description: "User not found"
                        }
                    }
                },

                patch: {
                    summary: "Update user",
                    tags: ["Users"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        name: {
                                            type: "string",
                                            example: "Updated Staff"
                                        },
                                        phone: {
                                            type: "string",
                                            example: "08012345678"
                                        },
                                        role: {
                                            type: "string",
                                            enum: ["admin", "staff"],
                                            example: "staff"
                                        },
                                        isActive: {
                                            type: "boolean",
                                            example: true
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        200: {
                            description: "User updated successfully"
                        },
                        400: {
                            description: "Invalid user ID"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Admin access required"
                        },
                        404: {
                            description: "User not found"
                        }
                    }
                },

                delete: {
                    summary: "Deactivate user",
                    tags: ["Users"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    responses: {
                        200: {
                            description: "User deactivated successfully"
                        },
                        400: {
                            description: "Invalid user ID"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Admin access required"
                        },
                        404: {
                            description: "User not found"
                        }
                    }
                }
            },

            "/api/users/{id}/restore": {
                patch: {
                    summary: "Restore deactivated user",
                    tags: ["Users"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    responses: {
                        200: {
                            description: "User restored successfully"
                        },
                        400: {
                            description: "Invalid user ID"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Admin access required"
                        },
                        404: {
                            description: "User not found"
                        }
                    }
                }
            },

            // =========================
            // DONORS
            // =========================

            "/api/donors": {
                post: {
                    summary: "Create a donor",
                    tags: ["Donors"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: ["name", "type"],
                                    properties: {
                                        name: {
                                            type: "string",
                                            example: "John Doe"
                                        },
                                        type: {
                                            type: "string",
                                            enum: [
                                                "individual",
                                                "organization"
                                            ],
                                            example: "individual"
                                        },
                                        email: {
                                            type: "string",
                                            format: "email",
                                            example: "john@example.com"
                                        },
                                        phone: {
                                            type: "string",
                                            example: "08012345678"
                                        },
                                        address: {
                                            type: "string",
                                            example: "Lagos, Nigeria"
                                        },
                                        organization: {
                                            type: "string",
                                            example: "ABC Foundation"
                                        },
                                        notes: {
                                            type: "string",
                                            example: "Regular book donor"
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        201: {
                            description: "Donor created successfully"
                        },
                        400: {
                            description: "Invalid donor data"
                        },
                        401: {
                            description: "Authentication required"
                        }
                    }
                },

                get: {
                    summary: "Get all donors",
                    tags: ["Donors"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    responses: {
                        200: {
                            description: "Donors retrieved successfully"
                        },
                        401: {
                            description: "Authentication required"
                        }
                    }
                }
            },

            "/api/donors/{id}": {
                get: {
                    summary: "Get donor by ID",
                    tags: ["Donors"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    responses: {
                        200: {
                            description: "Donor retrieved successfully"
                        },
                        400: {
                            description: "Invalid donor ID"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        404: {
                            description: "Donor not found"
                        }
                    }
                },

                patch: {
                    summary: "Update donor",
                    tags: ["Donors"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        name: {
                                            type: "string",
                                            example: "Updated Donor"
                                        },
                                        type: {
                                            type: "string",
                                            enum: [
                                                "individual",
                                                "organization"
                                            ],
                                            example: "organization"
                                        },
                                        email: {
                                            type: "string",
                                            format: "email",
                                            example: "updated@example.com"
                                        },
                                        phone: {
                                            type: "string",
                                            example: "08098765432"
                                        },
                                        address: {
                                            type: "string",
                                            example: "Ikeja, Lagos"
                                        },
                                        organization: {
                                            type: "string",
                                            example: "Updated Foundation"
                                        },
                                        notes: {
                                            type: "string",
                                            example: "Updated donor information"
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        200: {
                            description: "Donor updated successfully"
                        },
                        400: {
                            description: "Invalid donor ID"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        404: {
                            description: "Donor not found"
                        }
                    }
                },

                delete: {
                    summary: "Deactivate donor",
                    tags: ["Donors"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    responses: {
                        200: {
                            description: "Donor deactivated successfully"
                        },
                        400: {
                            description: "Invalid donor ID"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        404: {
                            description: "Donor not found"
                        }
                    }
                }
            },

            "/api/donors/{id}/restore": {
                patch: {
                    summary: "Restore deactivated donor",
                    tags: ["Donors"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    responses: {
                        200: {
                            description: "Donor restored successfully"
                        },
                        400: {
                            description: "Invalid donor ID"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Admin access required"
                        },
                        404: {
                            description: "Donor not found"
                        }
                    }
                }
            },

            // =========================
            // BOOKS
            // =========================

            "/api/books": {
                post: {
                    summary: "Create a book",
                    tags: ["Books"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: [
                                        "title",
                                        "author",
                                        "category",
                                        "quantity"
                                    ],
                                    properties: {
                                        title: {
                                            type: "string",
                                            example: "Things Fall Apart"
                                        },
                                        author: {
                                            type: "string",
                                            example: "Chinua Achebe"
                                        },
                                        isbn: {
                                            type: "string",
                                            example: "9780385474542"
                                        },
                                        category: {
                                            type: "string",
                                            example: "African Literature"
                                        },
                                        description: {
                                            type: "string",
                                            example: "A classic Nigerian novel."
                                        },
                                        condition: {
                                            type: "string",
                                            enum: [
                                                "new",
                                                "good",
                                                "fair",
                                                "poor"
                                            ],
                                            example: "good"
                                        },
                                        quantity: {
                                            type: "integer",
                                            minimum: 0,
                                            example: 20
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        201: {
                            description: "Book created successfully"
                        },
                        400: {
                            description: "Invalid book data"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Access denied"
                        }
                    }
                },

                get: {
                    summary: "Get all books",
                    tags: ["Books"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    responses: {
                        200: {
                            description: "Books retrieved successfully"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Access denied"
                        }
                    }
                }
            },

            "/api/books/slug/{slug}": {
                get: {
                    summary: "Get book by slug",
                    tags: ["Books"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "slug",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "things-fall-apart"
                        }
                    ],

                    responses: {
                        200: {
                            description: "Book retrieved successfully"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Access denied"
                        },
                        404: {
                            description: "Book not found"
                        }
                    }
                }
            },

            "/api/books/{id}": {
                get: {
                    summary: "Get book by ID",
                    tags: ["Books"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    responses: {
                        200: {
                            description: "Book retrieved successfully"
                        },
                        400: {
                            description: "Invalid book ID"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Access denied"
                        },
                        404: {
                            description: "Book not found"
                        }
                    }
                },

                patch: {
                    summary: "Update book",
                    tags: ["Books"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        title: {
                                            type: "string",
                                            example: "Things Fall Apart"
                                        },
                                        author: {
                                            type: "string",
                                            example: "Chinua Achebe"
                                        },
                                        isbn: {
                                            type: "string",
                                            example: "9780385474542"
                                        },
                                        category: {
                                            type: "string",
                                            example: "African Literature"
                                        },
                                        description: {
                                            type: "string",
                                            example: "Updated description"
                                        },
                                        condition: {
                                            type: "string",
                                            enum: [
                                                "new",
                                                "good",
                                                "fair",
                                                "poor"
                                            ],
                                            example: "good"
                                        },
                                        quantity: {
                                            type: "integer",
                                            minimum: 0,
                                            example: 25
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        200: {
                            description: "Book updated successfully"
                        },
                        400: {
                            description: "Invalid book ID or data"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Access denied"
                        },
                        404: {
                            description: "Book not found"
                        }
                    }
                },

                delete: {
                    summary: "Deactivate book",
                    tags: ["Books"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    responses: {
                        200: {
                            description: "Book deactivated successfully"
                        },
                        400: {
                            description: "Invalid book ID"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Access denied"
                        },
                        404: {
                            description: "Book not found"
                        }
                    }
                }
            },

            "/api/books/{id}/restore": {
                patch: {
                    summary: "Restore deactivated book",
                    tags: ["Books"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    responses: {
                        200: {
                            description: "Book restored successfully"
                        },
                        400: {
                            description: "Invalid book ID"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Admin access required"
                        },
                        404: {
                            description: "Book not found"
                        }
                    }
                }
            },

            // =========================
            // DONATIONS
            // =========================

            "/api/donations": {
                post: {
                    summary: "Create a donation",
                    tags: ["Donations"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: [
                                        "donor",
                                        "items"
                                    ],
                                    properties: {
                                        donor: {
                                            type: "string",
                                            example: "64f123456789abcdef123456"
                                        },
                                        items: {
                                            type: "array",
                                            minItems: 1,
                                            items: {
                                                type: "object",
                                                required: [
                                                    "book",
                                                    "quantity"
                                                ],
                                                properties: {
                                                    book: {
                                                        type: "string",
                                                        example: "64f123456789abcdef123456"
                                                    },
                                                    quantity: {
                                                        type: "integer",
                                                        minimum: 1,
                                                        example: 10
                                                    },
                                                    condition: {
                                                        type: "string",
                                                        enum: [
                                                            "new",
                                                            "good",
                                                            "fair",
                                                            "poor"
                                                        ],
                                                        example: "good"
                                                    }
                                                }
                                            }
                                        },
                                        donationDate: {
                                            type: "string",
                                            format: "date-time",
                                            example: "2026-10-01T10:00:00.000Z"
                                        },
                                        notes: {
                                            type: "string",
                                            example: "Donation received from donor."
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        201: {
                            description: "Donation created successfully"
                        },
                        400: {
                            description: "Invalid donation data or insufficient data"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        404: {
                            description: "Donor or book not found"
                        }
                    }
                },

                get: {
                    summary: "Get all donations",
                    tags: ["Donations"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    responses: {
                        200: {
                            description: "Donations retrieved successfully"
                        },
                        401: {
                            description: "Authentication required"
                        }
                    }
                }
            },

            "/api/donations/{id}": {
                get: {
                    summary: "Get donation by ID",
                    tags: ["Donations"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    responses: {
                        200: {
                            description: "Donation retrieved successfully"
                        },
                        400: {
                            description: "Invalid donation ID"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        404: {
                            description: "Donation not found"
                        }
                    }
                }
            },

            // =========================
            // BENEFICIARIES
            // =========================

            "/api/beneficiaries": {
                post: {
                    summary: "Create a beneficiary",
                    tags: ["Beneficiaries"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: ["name", "type"],
                                    properties: {
                                        name: {
                                            type: "string",
                                            example: "Government Secondary School Ikeja"
                                        },
                                        type: {
                                            type: "string",
                                            enum: [
                                                "school",
                                                "library",
                                                "organization",
                                                "community"
                                            ],
                                            example: "school"
                                        },
                                        contactPerson: {
                                            type: "string",
                                            example: "School Principal"
                                        },
                                        phone: {
                                            type: "string",
                                            example: "08012345678"
                                        },
                                        email: {
                                            type: "string",
                                            format: "email",
                                            example: "school@example.com"
                                        },
                                        address: {
                                            type: "string",
                                            example: "Ikeja, Lagos"
                                        },
                                        location: {
                                            type: "string",
                                            example: "Lagos"
                                        },
                                        notes: {
                                            type: "string",
                                            example: "Beneficiary school for book distribution."
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        201: {
                            description: "Beneficiary created successfully"
                        },
                        400: {
                            description: "Invalid beneficiary data"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Access denied"
                        }
                    }
                },

                get: {
                    summary: "Get all beneficiaries",
                    tags: ["Beneficiaries"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    responses: {
                        200: {
                            description: "Beneficiaries retrieved successfully"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Access denied"
                        }
                    }
                }
            },

            "/api/beneficiaries/slug/{slug}": {
                get: {
                    summary: "Get beneficiary by slug",
                    tags: ["Beneficiaries"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "slug",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "government-secondary-school-ikeja-lagos"
                        }
                    ],

                    responses: {
                        200: {
                            description: "Beneficiary retrieved successfully"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Access denied"
                        },
                        404: {
                            description: "Beneficiary not found"
                        }
                    }
                }
            },

            "/api/beneficiaries/{id}": {
                get: {
                    summary: "Get beneficiary by ID",
                    tags: ["Beneficiaries"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    responses: {
                        200: {
                            description: "Beneficiary retrieved successfully"
                        },
                        400: {
                            description: "Invalid beneficiary ID"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Access denied"
                        },
                        404: {
                            description: "Beneficiary not found"
                        }
                    }
                },

                patch: {
                    summary: "Update beneficiary",
                    tags: ["Beneficiaries"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        name: {
                                            type: "string",
                                            example: "Government Secondary School Ikeja Lagos"
                                        },
                                        type: {
                                            type: "string",
                                            enum: [
                                                "school",
                                                "library",
                                                "organization",
                                                "community"
                                            ],
                                            example: "school"
                                        },
                                        contactPerson: {
                                            type: "string",
                                            example: "School Principal"
                                        },
                                        phone: {
                                            type: "string",
                                            example: "08012345678"
                                        },
                                        email: {
                                            type: "string",
                                            format: "email",
                                            example: "school@example.com"
                                        },
                                        address: {
                                            type: "string",
                                            example: "Ikeja, Lagos"
                                        },
                                        location: {
                                            type: "string",
                                            example: "Lagos"
                                        },
                                        notes: {
                                            type: "string",
                                            example: "Updated beneficiary information."
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        200: {
                            description: "Beneficiary updated successfully"
                        },
                        400: {
                            description: "Invalid beneficiary ID or data"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Access denied"
                        },
                        404: {
                            description: "Beneficiary not found"
                        }
                    }
                },

                delete: {
                    summary: "Deactivate beneficiary",
                    tags: ["Beneficiaries"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    responses: {
                        200: {
                            description: "Beneficiary deactivated successfully"
                        },
                        400: {
                            description: "Invalid beneficiary ID"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Access denied"
                        },
                        404: {
                            description: "Beneficiary not found"
                        }
                    }
                }
            },

            "/api/beneficiaries/{id}/restore": {
                patch: {
                    summary: "Restore deactivated beneficiary",
                    tags: ["Beneficiaries"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    responses: {
                        200: {
                            description: "Beneficiary restored successfully"
                        },
                        400: {
                            description: "Invalid beneficiary ID"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Admin access required"
                        },
                        404: {
                            description: "Beneficiary not found"
                        }
                    }
                }
            },

            // =========================
            // DISTRIBUTIONS
            // =========================

            "/api/distributions": {
                post: {
                    summary: "Create a book distribution",
                    tags: ["Distributions"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: [
                                        "beneficiary",
                                        "items"
                                    ],
                                    properties: {
                                        beneficiary: {
                                            type: "string",
                                            example: "64f123456789abcdef123456"
                                        },
                                        items: {
                                            type: "array",
                                            minItems: 1,
                                            items: {
                                                type: "object",
                                                required: [
                                                    "book",
                                                    "quantity"
                                                ],
                                                properties: {
                                                    book: {
                                                        type: "string",
                                                        example: "64f123456789abcdef123456"
                                                    },
                                                    quantity: {
                                                        type: "integer",
                                                        minimum: 1,
                                                        example: 10
                                                    }
                                                }
                                            }
                                        },
                                        distributionDate: {
                                            type: "string",
                                            format: "date-time",
                                            example: "2026-10-01T12:00:00.000Z"
                                        },
                                        destination: {
                                            type: "string",
                                            example: "Government Secondary School Ikeja Lagos"
                                        },
                                        notes: {
                                            type: "string",
                                            example: "Books distributed to beneficiary."
                                        }
                                    }
                                }
                            }
                        }
                    },

                    responses: {
                        201: {
                            description: "Distribution created successfully"
                        },
                        400: {
                            description: "Invalid data or insufficient inventory"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        404: {
                            description: "Beneficiary or book not found"
                        }
                    }
                },

                get: {
                    summary: "Get all distributions",
                    tags: ["Distributions"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    responses: {
                        200: {
                            description: "Distributions retrieved successfully"
                        },
                        401: {
                            description: "Authentication required"
                        }
                    }
                }
            },

            "/api/distributions/{id}": {
                get: {
                    summary: "Get distribution by ID",
                    tags: ["Distributions"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: {
                                type: "string"
                            },
                            example: "64f123456789abcdef123456"
                        }
                    ],

                    responses: {
                        200: {
                            description: "Distribution retrieved successfully"
                        },
                        400: {
                            description: "Invalid distribution ID"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        404: {
                            description: "Distribution not found"
                        }
                    }
                }
            },

            // =========================
            // INVENTORY
            // =========================

            "/api/inventory": {
                get: {
                    summary: "Get current book inventory",
                    tags: ["Inventory"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    responses: {
                        200: {
                            description: "Inventory retrieved successfully"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Access denied"
                        }
                    }
                }
            },

            // =========================
            // REPORTS
            // =========================

            "/api/reports/dashboard": {
                get: {
                    summary: "Get dashboard report",
                    tags: ["Reports"],

                    security: [
                        {
                            bearerAuth: []
                        }
                    ],

                    responses: {
                        200: {
                            description: "Dashboard report retrieved successfully"
                        },
                        401: {
                            description: "Authentication required"
                        },
                        403: {
                            description: "Access denied"
                        }
                    }
                }
            }
        }
    },

    apis: []
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;