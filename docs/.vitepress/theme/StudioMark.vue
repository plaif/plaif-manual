<template>
  <svg viewBox="0 0 340 320" aria-hidden="true" fill="none">
    <defs>
      <linearGradient id="top" x2="1" y2="1">
        <stop stop-color="#b1f6ff"/><stop offset="1" stop-color="#19c5ff"/>
      </linearGradient>
      <linearGradient id="left" x2=".3" y2="1">
        <stop stop-color="#008dee"/><stop offset="1" stop-color="#24cdff"/>
      </linearGradient>
      <linearGradient id="right" x2="1" y2=".6">
        <stop stop-color="#046de3"/><stop offset="1" stop-color="#00bdf6"/>
      </linearGradient>
      <linearGradient id="arm" x1="0" y1="1" x2=".6" y2="0">
        <stop stop-color="#0870d7"/><stop offset="1" stop-color="#07bfee"/>
      </linearGradient>
      <radialGradient id="halo">
        <stop stop-color="#26c5ff" stop-opacity=".2"/><stop offset="1" stop-color="#26c5ff" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="170" cy="162" r="160" fill="url(#halo)"/>
    <!-- Isometric work surface -->
    <path d="M39 203 170 139 301 203 170 268Z" fill="url(#top)"/>
    <path d="M39 203 170 268V306L39 241Z" fill="url(#left)"/>
    <path d="M301 203 170 268V306L301 241Z" fill="url(#right)"/>
    <path d="M39 203 170 268 301 203M170 268V306" stroke="white" stroke-opacity=".46" stroke-width="2"/>
    <ellipse cx="133" cy="210" rx="53" ry="16" fill="#0067cf" opacity=".22"/>
    <ellipse cx="230" cy="205" rx="27" ry="10" fill="#007cdc" opacity=".21"/>
    <!-- Pedestal and articulated arm -->
    <path d="M83 192C83 174 161 174 161 192V206C161 226 83 226 83 206Z" fill="url(#right)"/>
    <ellipse cx="122" cy="192" rx="39" ry="14" fill="white"/>
    <path d="M94 193 101 158H143L150 193C147 204 97 204 94 193Z" fill="url(#right)"/>
    <path d="M122 164 93 78 195 43 230 97" stroke="#007bd4" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M122 158 93 72 195 37 230 91" stroke="url(#arm)" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M115 138 100 94M119 63 167 47M208 57 220 76" stroke="#fff" stroke-opacity=".86" stroke-width="5" stroke-linecap="round"/>
    <g fill="white" stroke="url(#right)" stroke-width="7">
      <circle cx="122" cy="158" r="25"/>
      <circle cx="93" cy="72" r="25"/>
      <circle cx="195" cy="37" r="21"/>
    </g>
    <g fill="url(#left)">
      <circle cx="122" cy="158" r="11"/>
      <circle cx="93" cy="72" r="11"/>
      <circle cx="195" cy="37" r="9"/>
    </g>
    <!-- Gripper and workpiece -->
    <path d="M230 108V126M204 151V134L218 124H242L256 134V151" stroke="#077fd4" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="209" y="81" width="42" height="33" rx="12" fill="url(#left)"/>
    <path d="M216 104H244" stroke="white" stroke-width="4" stroke-linecap="round"/>
    <path d="M207 158 230 147 253 158 230 170Z" fill="url(#top)"/>
    <path d="M207 158 230 170V193L207 181Z" fill="url(#left)"/>
    <path d="M253 158 230 170V193L253 181Z" fill="url(#right)"/>
  </svg>
</template>
