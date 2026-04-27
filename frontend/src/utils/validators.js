import * as yup from 'yup';

export const loginSchema = yup.object({
  email: yup.string().email('Invalid email format').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

export const registerSchema = yup.object({
  name: yup.string().min(3, 'Name must be at least 3 characters').max(60).required('Full name is required'),
  email: yup.string().email('Invalid email format').required('Email is required'),
  rollNumber: yup.string().when('role', {
    is: 'STUDENT',
    then: (schema) => schema.required('Roll number is required for students'),
    otherwise: (schema) => schema.optional(),
  }),
  role: yup.string().oneOf(['STUDENT', 'ADMIN'], 'Select a valid role').required('Role is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password')], 'Passwords do not match')
    .required('Please confirm your password'),
});

export const projectSchema = yup.object({
  title: yup.string().min(3, 'Title must be at least 3 characters').max(100).required('Project title is required'),
  description: yup.string().min(20, 'Description must be at least 20 characters').required('Description is required'),
  techStack: yup.string().required('Tech stack is required'),
  githubUrl: yup.string().url('Must be a valid URL').nullable().transform(v => v === '' ? null : v),
  liveUrl: yup.string().url('Must be a valid URL').nullable().transform(v => v === '' ? null : v),
  status: yup.string().optional(),
  milestones: yup.string().optional(),
});

export const feedbackSchema = yup.object({
  comment: yup.string().min(5, 'Comment must be at least 5 characters').required('Feedback comment is required'),
  grade: yup.string().optional(),
});

export const portfolioSchema = yup.object({
  bio: yup.string().max(500, 'Bio must be under 500 characters').optional(),
  skills: yup.string().optional(),
  linkedinUrl: yup.string().url('Must be a valid URL').nullable().transform(v => v === '' ? null : v),
  githubUrl: yup.string().url('Must be a valid URL').nullable().transform(v => v === '' ? null : v),
  websiteUrl: yup.string().url('Must be a valid URL').nullable().transform(v => v === '' ? null : v),
  achievements: yup.string().optional(),
});
