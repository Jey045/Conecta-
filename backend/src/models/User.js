import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Por favor, adicione um nome'],
      trim: true,
      maxlength: [50, 'O nome não pode ter mais que 50 caracteres'],
    },
    email: {
      type: String,
      required: [true, 'Por favor, adicione um e-mail'],
      unique: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Por favor, adicione um e-mail válido',
      ],
    },
    password: {
      type: String,
      required: [true, 'Por favor, adicione uma senha'],
      minlength: [6, 'A senha deve ter pelo menos 6 caracteres'],
      select: false,
    },
    role: {
      type: String,
      enum: ['user', 'business', 'admin'],
      default: 'user',
    },
    photo: {
      type: String,
      default: 'default.jpg',
    },
    bio: {
      type: String,
      maxlength: [500, 'A biografia não pode ter mais que 500 caracteres'],
      default: '',
    },
    location: {
      type: String,
      default: '',
    },
    website: {
      type: String,
      match: [
        /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/,
        'Por favor, use uma URL válida com HTTP ou HTTPS',
      ],
      default: '',
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Encrypt password using bcrypt
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Sign JWT and return
userSchema.methods.getSignedJwtToken = function () {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

// Match user entered password to hashed password in database
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Virtual for user's posts
userSchema.virtual('posts', {
  ref: 'Post',
  localField: '_id',
  foreignField: 'user',
  justOne: false,
});

// Virtual for user's products
userSchema.virtual('products', {
  ref: 'Product',
  localField: '_id',
  foreignField: 'user',
  justOne: false,
});

// Cascade delete posts and products when a user is deleted
userSchema.pre('remove', async function (next) {
  await this.model('Post').deleteMany({ user: this._id });
  await this.model('Product').deleteMany({ user: this._id });
  next();
});

export default mongoose.model('User', userSchema);
