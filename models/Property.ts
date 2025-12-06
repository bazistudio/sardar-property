// models/Property.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IProperty extends Document {
  title: string;
  description: string;
  price: number;
  location: {
    address: string;
    city: string;
    state: string;
    country: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  type: 'residential' | 'commercial' | 'plot' | 'apartment' | 'villa' | 'office';
  category: 'sale' | 'rent';
  details: {
    bedrooms: number;
    bathrooms: number;
    area: number; // in sqft
    yearBuilt?: number;
    floors?: number;
    parking?: number;
  };
  amenities: string[];
  images: {
    url: string;
    publicId: string;
    isPrimary: boolean;
  }[];
  status: 'available' | 'sold' | 'rented' | 'pending';
  owner: mongoose.Types.ObjectId;
  agent?: mongoose.Types.ObjectId;
  views: number;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const PropertySchema: Schema = new Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters'],
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    maxlength: [2000, 'Description cannot exceed 2000 characters'],
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price must be positive'],
  },
  location: {
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true,
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
    },
    state: {
      type: String,
      required: [true, 'State is required'],
      trim: true,
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
      trim: true,
      default: 'India',
    },
    coordinates: {
      lat: { type: Number },
      lng: { type: Number },
    },
  },
  type: {
    type: String,
    enum: ['residential', 'commercial', 'plot', 'apartment', 'villa', 'office'],
    required: true,
  },
  category: {
    type: String,
    enum: ['sale', 'rent'],
    required: true,
  },
  details: {
    bedrooms: {
      type: Number,
      required: true,
      min: [0, 'Bedrooms must be positive'],
    },
    bathrooms: {
      type: Number,
      required: true,
      min: [0, 'Bathrooms must be positive'],
    },
    area: {
      type: Number,
      required: true,
      min: [1, 'Area must be at least 1 sqft'],
    },
    yearBuilt: {
      type: Number,
      min: [1800, 'Year built seems invalid'],
    },
    floors: {
      type: Number,
      min: [1, 'Floors must be at least 1'],
    },
    parking: {
      type: Number,
      min: [0, 'Parking cannot be negative'],
    },
  },
  amenities: [{
    type: String,
    trim: true,
  }],
  images: [{
    url: {
      type: String,
      required: true,
    },
    publicId: {
      type: String,
      required: true,
    },
    isPrimary: {
      type: Boolean,
      default: false,
    },
  }],
  status: {
    type: String,
    enum: ['available', 'sold', 'rented', 'pending'],
    default: 'available',
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  agent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  views: {
    type: Number,
    default: 0,
  },
  featured: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update updatedAt on save
PropertySchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Create indexes for better query performance
PropertySchema.index({ title: 'text', description: 'text', 'location.address': 'text' });
PropertySchema.index({ price: 1 });
PropertySchema.index({ 'location.city': 1, 'location.state': 1 });
PropertySchema.index({ featured: 1, createdAt: -1 });
PropertySchema.index({ status: 1 });
PropertySchema.index({ owner: 1 });

export default mongoose.models.Property || mongoose.model<IProperty>('Property', PropertySchema);