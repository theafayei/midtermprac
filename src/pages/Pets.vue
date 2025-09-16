<template>
<div>
    <h2>Available Pets</h2>
    <div v-if="error" class="alert alert-danger">{{ error }}</div>
    <ul class="list-group">
        <li v-for="pet in pets" :key="pet.id" class="list-group-item">
            <strong>{{ pet.name }}</strong>
        </li>
    </ul>
</div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const pets = ref([]);
const error = ref("");

const fetchPets = async () => {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Failed to fetch pets.");
        pets.value = await res.json();
    } catch (err) {
        error.value = err.message;
    }
};

onMounted(fetchPets);
</script>