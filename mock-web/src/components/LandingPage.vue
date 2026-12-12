<template>
    <div class="prose prose-slate">
        <h1>The Incentimeleon system</h1>
        <p>
            <strong>Hey!</strong> This site is part of our prototype implementation of a privacy-preserving incentive system.
            We use <strong>modern cryptographic methods</strong> (zero-knowledge proofs, pairing-based signatures, etc.) to reclaim <strong>user privacy</strong> when taking part in loyalty promotions.
        </p>
        <p>
            This standalone demo uses fictional shopping baskets and registration coupons.
            You can explore it without installing the app.
        </p>

        <h2>Explore the demo</h2>
        <ul>
            <li>Watch the animations on the <router-link to="/about">About page</router-link>.</li>
            <li>Browse <router-link to="/shopping-items">products and barcodes</router-link>.</li>
            <li>Compare <router-link to="/store-frontend">Store One</router-link> and
                <router-link to="/store-two-frontend">Store Two</router-link> to see what happens when a shopper spends the same token twice.</li>
            <li>See the registration coupons in the <router-link to="/provider-frontend">provider view</router-link>.</li>
        </ul>
    </div>
</template>
