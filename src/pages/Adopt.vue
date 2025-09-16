<template>
  <div>
    <h2>Adopt a Pet</h2>

    <!-- Inline error stays here -->
    <div v-if="error" class="alert alert-danger">{{ error }}</div>

    <form @submit.prevent="submitForm" class="mt-3">
      <div class="mb-3">
        <label class="form-label">Name</label>
        <input v-model="name" type="text" class="form-control" placeholder="Enter your name" />
      </div>
      <div class="mb-3">
        <label class="form-label">Email</label>
        <input v-model="email" type="email" class="form-control" placeholder="Enter your email" />
      </div>
      <div class="mb-3">
        <label class="form-label">Why do you want to adopt?</label>
        <textarea v-model="message" class="form-control"></textarea>
      </div>
      <button type="submit" class="btn btn-primary">Submit Adoption Request</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const name = ref("");
const email = ref("");
const message = ref("");
const error = ref("");

const submitForm = async () => {
  error.value = "";

  if (!name.value || !email.value) {
    error.value = "Name and Email are required.";
    return;
  }

  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name.value,
        email: email.value,
        message: message.value,
      }),
    });

    if (!res.ok) throw new Error("Failed to submit adoption form.");


    alert("✅ Your adoption request has been submitted!");
    name.value = "";
    email.value = "";
    message.value = "";
  } catch (err) {

    alert("❌ " + err.message);
  }
};
</script>
