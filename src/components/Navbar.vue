<script setup>
const isLoggedIn = localStorage.getItem("authToken")
const isAdmin = localStorage.getItem ("isAdmin")

import { useRouter } from "vue-router";
import {useAuth} from '../services/auth'

const router = useRouter();
const { logout} = useAuth()

</script>

<template>




<v-app-bar color="primary">
        <v-app-bar-title>
            <router-link to="/"><strong>Quick shops</strong></router-link>
        </v-app-bar-title>
        <v-btn to="/login">Login</v-btn>
        <v-btn to="/admin">Admin</v-btn>
        <v-btn to="/signup">Signup</v-btn>
        <v-btn to="/profile">Profile</v-btn>
        <v-btn to="/products">Products</v-btn>
        <v-btn to="/productDetails">Product Details</v-btn>
        <v-btn to="/orders">Orders</v-btn>
         <v-btn icon="mdi-account" v-if="isLoggedIn">P
            <v-menu activator="parent">
                <v-list>
                    <v-list-item>
                        <v-btn color="primary" to="/profile">Profile</v-btn>                        
                    </v-list-item>
                    <v-list-item>
                        <v-btn color="primary" @click="()=> { logout(); router.push('/')}" class="mdi mdi-logout-variant " >Logout</v-btn>                        
                    </v-list-item>
                </v-list>
            </v-menu>
        </v-btn>
            <v-btn to="/login" v-else>Login</v-btn>
        </v-app-bar>
    </template>