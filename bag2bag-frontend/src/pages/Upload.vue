<template>
  <main class="upload-page">
    <div class="upload-container">
      <div class="header">
        <h2>📸 Upload Your Item</h2>
        <p class="subtitle">Share your item with the community</p>
      </div>

      <!-- Image Upload Section -->
      <div class="image-upload-section">
        <div class="image-upload-area" @click="$refs.fileInput.click()" :class="{ 'has-image': form.image }">
          <div v-if="!imagePreview" class="upload-placeholder">
            <div class="upload-icon">📷</div>
            <p>Click to upload image</p>
            <span class="upload-hint">PNG, JPG up to 10MB</span>
          </div>
          <div v-else class="image-preview">
            <img :src="imagePreview" alt="Preview" />
            <div class="image-overlay">
              <button type="button" @click.stop="removeImage" class="remove-btn">×</button>
            </div>
          </div>
        </div>
        <input
          ref="fileInput"
          type="file"
          @change="onFileChange"
          accept="image/*"
          style="display: none"
        />
      </div>

      <!-- Listing Type Selection -->
      <div class="listing-type-section">
        <h3 class="section-title">What would you like to do?</h3>
        <div class="listing-type-buttons">
          <button
            type="button"
            @click="form.listingType = 'sell'"
            :class="['type-btn', { active: form.listingType === 'sell' }]"
          >
            <div class="type-icon">💰</div>
            <div class="type-content">
              <div class="type-title">Sell</div>
              <div class="type-desc">Sell your item for money</div>
            </div>
          </button>

          <button
            type="button"
            @click="form.listingType = 'exchange'"
            :class="['type-btn', { active: form.listingType === 'exchange' }]"
          >
            <div class="type-icon">🔄</div>
            <div class="type-content">
              <div class="type-title">Exchange</div>
              <div class="type-desc">Trade for other items</div>
            </div>
          </button>
        </div>
      </div>

      <!-- Form Fields -->
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label">
            <span class="label-text">Item Name</span>
            <span class="required">*</span>
          </label>
          <input
            v-model="form.itemName"
            type="text"
            class="form-input"
            placeholder="Enter item name"
          />
        </div>

        <!-- Sell Form Fields -->
        <template v-if="form.listingType === 'sell'">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">
                <span class="label-text">Original Price</span>
                <span class="required">*</span>
              </label>
              <div class="input-with-prefix">
                <span class="prefix">$</span>
                <input
                  v-model="form.itemPrice"
                  type="number"
                  class="form-input with-prefix"
                  placeholder="0.00"
                  step="0.01"
                />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">
                <span class="label-text">Selling Price</span>
                <span class="required">*</span>
              </label>
              <div class="input-with-prefix">
                <span class="prefix">$</span>
                <input
                  v-model="form.expectPrice"
                  type="number"
                  class="form-input with-prefix"
                  placeholder="0.00"
                  step="0.01"
                />
              </div>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">
              <span class="label-text">Condition</span>
              <span class="required">*</span>
            </label>
            <select v-model="form.condition" class="form-input">
              <option value="">Select condition</option>
              <option value="new">Brand New</option>
              <option value="like-new">Like New</option>
              <option value="excellent">Excellent</option>
              <option value="good">Good</option>
              <option value="fair">Fair</option>
              <option value="poor">Poor</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">
              <span class="label-text">Payment Methods</span>
            </label>
            <div class="checkbox-group">
              <label class="checkbox-item">
                <input type="checkbox" v-model="form.paymentMethods" value="cash">
                <span class="checkmark"></span>
                Cash
              </label>
              <label class="checkbox-item">
                <input type="checkbox" v-model="form.paymentMethods" value="venmo">
                <span class="checkmark"></span>
                Venmo
              </label>
              <label class="checkbox-item">
                <input type="checkbox" v-model="form.paymentMethods" value="paypal">
                <span class="checkmark"></span>
                PayPal
              </label>
              <label class="checkbox-item">
                <input type="checkbox" v-model="form.paymentMethods" value="bank-transfer">
                <span class="checkmark"></span>
                Bank Transfer
              </label>
            </div>
          </div>
        </template>

        <!-- Exchange Form Fields -->
        <template v-else-if="form.listingType === 'exchange'">
          <div class="form-group">
            <label class="form-label">
              <span class="label-text">Estimated Value</span>
            </label>
            <div class="input-with-prefix">
              <span class="prefix">$</span>
              <input
                v-model="form.estimatedValue"
                type="number"
                class="form-input with-prefix"
                placeholder="0.00"
                step="0.01"
              />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">
              <span class="label-text">What are you looking for?</span>
              <span class="required">*</span>
            </label>
            <textarea
              v-model="form.exchangeWants"
              class="form-textarea"
              placeholder="Describe what items you'd like to exchange for (e.g., books, electronics, clothing, etc.)"
              rows="3"
            ></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">
              <span class="label-text">Preferred Exchange Type</span>
            </label>
            <div class="radio-group">
              <label class="radio-item">
                <input type="radio" v-model="form.exchangeType" value="direct">
                <span class="radiomark"></span>
                Direct Exchange (1:1 trade)
              </label>
              <label class="radio-item">
                <input type="radio" v-model="form.exchangeType" value="multiple">
                <span class="radiomark"></span>
                Multiple Items Exchange
              </label>
              <label class="radio-item">
                <input type="radio" v-model="form.exchangeType" value="partial-cash">
                <span class="radiomark"></span>
                Partial Cash + Item
              </label>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">
              <span class="label-text">Exchange Location Preference</span>
            </label>
            <select v-model="form.exchangeLocation" class="form-input">
              <option value="">Select preference</option>
              <option value="campus">On Campus</option>
              <option value="public-place">Public Place</option>
              <option value="my-place">My Place</option>
              <option value="your-place">Your Place</option>
              <option value="shipping">Shipping</option>
            </select>
          </div>
        </template>

        <!-- Common Fields -->
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">
              <span class="label-text">Date Purchased</span>
            </label>
            <input
              v-model="form.dateBought"
              type="date"
              class="form-input"
            />
          </div>

          <div class="form-group">
            <label class="form-label">
              <span class="label-text">Category</span>
            </label>
            <select v-model="form.itemType" class="form-input">
              <option value="">Select category</option>
              <option value="electronics">Electronics</option>
              <option value="clothing">Clothing</option>
              <option value="books">Books</option>
              <option value="furniture">Furniture</option>
              <option value="sports">Sports</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">
            <span class="label-text">Description</span>
          </label>
          <textarea
            v-model="form.itemDescription"
            class="form-textarea"
            :placeholder="form.listingType === 'sell' ? 'Describe your item\'s condition, features, and any other details...' : 'Describe your item and why you want to exchange it...'"
            rows="4"
          ></textarea>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="action-buttons">
        <button @click="$router.push('/profile')" class="btn btn-secondary">
          ← Back
        </button>
        <button @click="submitForm" class="btn btn-primary" :disabled="!isFormValid">
          <span class="btn-text">{{ form.listingType === 'sell' ? 'List for Sale' : 'List for Exchange' }}</span>
          <span class="btn-icon">{{ form.listingType === 'sell' ? '💰' : '🔄' }}</span>
        </button>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed } from "vue";

const form = ref({
  itemName: "",
  itemPrice: "",
  expectPrice: "",
  estimatedValue: "",
  dateBought: "",
  itemType: "",
  itemDescription: "",
  exchangeWants: "",
  condition: "",
  paymentMethods: [],
  exchangeType: "direct",
  exchangeLocation: "",
  image: null,
  listingType: "sell" // "sell" or "exchange"
});

const imagePreview = ref(null);

const isFormValid = computed(() => {
  const baseValid = form.value.itemName;

  if (form.value.listingType === 'sell') {
    return baseValid && form.value.itemPrice && form.value.expectPrice && form.value.condition;
  } else {
    return baseValid && form.value.exchangeWants;
  }
});

const onFileChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    form.value.image = file;

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      imagePreview.value = e.target.result;
    };
    reader.readAsDataURL(file);
  }
};

const removeImage = () => {
  form.value.image = null;
  imagePreview.value = null;
};

const submitForm = () => {
  if (!isFormValid.value) {
    alert("Please fill in all required fields");
    return;
  }

  console.log("提交的数据：", form.value);
  const action = form.value.listingType === 'sell' ? 'listed for sale' : 'listed for exchange';
  alert(`Item ${action} successfully! 🎉`);
};
</script>

<style scoped>
.upload-page {
  min-height: 100vh;
  background: #f8fafc;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}

.upload-container {
  background: white;
  border-radius: 24px;
  padding: 32px;
  width: 100%;
  max-width: 600px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  border: 1px solid #e2e8f0;
}

.header {
  text-align: center;
  margin-bottom: 32px;
}

.header h2 {
  font-size: 2rem;
  font-weight: 700;
  color: #1a202c;
  margin: 0 0 8px 0;
}

.subtitle {
  color: #6b7280;
  margin: 0;
  font-size: 1rem;
}

.image-upload-section {
  margin-bottom: 32px;
}

.image-upload-area {
  border: 2px dashed #d1d5db;
  border-radius: 16px;
  padding: 32px 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: #fafafa;
  position: relative;
  overflow: hidden;
}

.image-upload-area:hover {
  border-color: #3b82f6;
  background: #eff6ff;
  transform: translateY(-2px);
}

.image-upload-area.has-image {
  border-style: solid;
  border-color: #10b981;
  background: white;
  padding: 8px;
}

.upload-placeholder {
  pointer-events: none;
}

.upload-icon {
  font-size: 3rem;
  margin-bottom: 16px;
  opacity: 0.6;
}

.upload-placeholder p {
  font-size: 1.1rem;
  font-weight: 600;
  color: #374151;
  margin: 0 0 8px 0;
}

.upload-hint {
  color: #9ca3af;
  font-size: 0.875rem;
}

.image-preview {
  position: relative;
  display: inline-block;
}

.image-preview img {
  max-width: 100%;
  max-height: 200px;
  border-radius: 12px;
  object-fit: cover;
}

.image-overlay {
  position: absolute;
  top: 8px;
  right: 8px;
}

.remove-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(239, 68, 68, 0.9);
  color: white;
  border: none;
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.remove-btn:hover {
  background: rgb(239, 68, 68);
  transform: scale(1.1);
}

.form-grid {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 8px;
  font-weight: 600;
  color: #374151;
}

.required {
  color: #ef4444;
}

.input-with-prefix {
  position: relative;
  display: flex;
  align-items: center;
}

.prefix {
  position: absolute;
  left: 16px;
  color: #6b7280;
  font-weight: 600;
  z-index: 1;
  pointer-events: none;
}

.form-input {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.2s ease;
  background: white;
  box-sizing: border-box;
}

.form-input.with-prefix {
  padding-left: 40px;
}

.form-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-input::placeholder {
  color: #9ca3af;
}

.form-textarea {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.2s ease;
  background: white;
  resize: vertical;
  min-height: 100px;
  font-family: inherit;
  box-sizing: border-box;
}

.form-textarea:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.action-buttons {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 32px;
  gap: 16px;
}

.btn {
  padding: 14px 28px;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}

.btn-secondary {
  background: #f3f4f6;
  color: #6b7280;
  border: 2px solid #e5e7eb;
}

.btn-secondary:hover {
  background: #e5e7eb;
  transform: translateY(-2px);
}

.btn-primary {
  background: #3b82f6;
  color: white;
  flex: 1;
  justify-content: center;
}

.btn-primary:hover:not(:disabled) {
  background: #2563eb;
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(59, 130, 246, 0.25);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

/* Checkbox and Radio Styles */
.checkbox-group, .radio-group {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 8px;
}

.checkbox-item, .radio-item {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 8px;
  transition: background-color 0.2s ease;
}

.checkbox-item:hover, .radio-item:hover {
  background-color: #f3f4f6;
}

.checkbox-item input[type="checkbox"],
.radio-item input[type="radio"] {
  margin: 0;
  width: 16px;
  height: 16px;
  accent-color: #3b82f6;
}

.checkmark, .radiomark {
  width: 16px;
  height: 16px;
  border: 2px solid #d1d5db;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.radiomark {
  border-radius: 50%;
}

/* Listing Type Selection Styles */
.listing-type-section {
  margin-bottom: 32px;
}

.section-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #374151;
  margin: 0 0 20px 0;
  text-align: center;
}

.listing-type-buttons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.type-btn {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: white;
  border: 2px solid #e5e7eb;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
}

.type-btn:hover {
  border-color: #3b82f6;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
}

.type-btn.active {
  border-color: #3b82f6;
  background: #eff6ff;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
}

.type-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.type-content {
  flex: 1;
}

.type-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 4px;
}

.type-desc {
  font-size: 0.875rem;
  color: #6b7280;
  line-height: 1.4;
}

@media (max-width: 640px) {
  .upload-container {
    margin: 0;
    padding: 24px;
    border-radius: 16px;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .listing-type-buttons {
    grid-template-columns: 1fr;
  }

  .checkbox-group, .radio-group {
    grid-template-columns: 1fr;
  }

  .action-buttons {
    flex-direction: column-reverse;
  }

  .btn {
    width: 100%;
    justify-content: center;
  }
}</style>
