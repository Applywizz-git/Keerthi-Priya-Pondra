import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				// Brand colors
				cream: 'hsl(var(--cream))',
				golden: 'hsl(var(--golden))',
				lavender: 'hsl(var(--lavender))',
				'deep-purple': 'hsl(var(--deep-purple))',
				'brand-orange': 'hsl(var(--brand-orange))',
				'brand-orange-light': 'hsl(var(--brand-orange-light))',
				'brand-orange-bright': 'hsl(var(--brand-orange-bright))',
				'brand-purple': 'hsl(var(--brand-purple))',
				'brand-purple-dark': 'hsl(var(--brand-purple-dark))'
			},
			backgroundImage: {
				'gradient-hero': 'var(--gradient-hero)',
				'gradient-card': 'var(--gradient-card)',
				'gradient-primary': 'var(--gradient-primary)',
				'gradient-text': 'var(--gradient-text)',
				'gradient-3d': 'var(--gradient-3d)',
				'gradient-orange-glow': 'var(--gradient-orange-glow)',
				'gradient-skills': 'var(--gradient-skills)'
			},
			boxShadow: {
				'3d': 'var(--shadow-3d)',
				'3d-hover': 'var(--shadow-3d-hover)',
				'glow': 'var(--shadow-glow)',
				'orange-glow': 'var(--shadow-orange-glow)',
				'card-3d': 'var(--shadow-card-3d)'
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
				float: {
					'0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
					'50%': { transform: 'translateY(-20px) rotate(5deg)' }
				},
				'float-reverse': {
					'0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
					'50%': { transform: 'translateY(20px) rotate(-5deg)' }
				},
				sway: {
					'0%, 100%': { transform: 'rotate(0deg)' },
					'50%': { transform: 'rotate(15deg)' }
				},
				blink: {
					'0%, 50%': { opacity: '1' },
					'51%, 100%': { opacity: '0' }
				},
				shimmer: {
					'0%': { backgroundPosition: '-200% 0' },
					'100%': { backgroundPosition: '200% 0' }
				},
				'fade-in-up': {
					'0%': { opacity: '0', transform: 'translateY(20px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'slide-in-left': {
					'0%': { opacity: '0', transform: 'translateX(-50px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' }
				},
				'slide-in-right': {
					'0%': { opacity: '0', transform: 'translateX(50px)' },
					'100%': { opacity: '1', transform: 'translateX(0)' }
				},
				'glow-pulse': {
					'0%, 100%': { boxShadow: '0 0 20px hsl(var(--brand-orange-bright) / 0.3)' },
					'50%': { boxShadow: '0 0 40px hsl(var(--brand-orange-bright) / 0.6)' }
				},
				'rotate-3d': {
					'0%': { transform: 'rotateY(0deg) rotateX(0deg)' },
					'25%': { transform: 'rotateY(90deg) rotateX(0deg)' },
					'50%': { transform: 'rotateY(180deg) rotateX(0deg)' },
					'75%': { transform: 'rotateY(270deg) rotateX(0deg)' },
					'100%': { transform: 'rotateY(360deg) rotateX(0deg)' }
				},
				'scale-breath': {
					'0%, 100%': { transform: 'scale(1)' },
					'50%': { transform: 'scale(1.05)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'float': 'float 6s ease-in-out infinite',
				'float-slow': 'float 8s ease-in-out infinite',
				'float-reverse': 'float-reverse 7s ease-in-out infinite',
				'pulse-slow': 'pulse 4s ease-in-out infinite',
				'bounce-slow': 'bounce 3s ease-in-out infinite',
				'sway': 'sway 4s ease-in-out infinite',
				'blink': 'blink 1s infinite',
				'shimmer': 'shimmer 2s linear infinite',
				'fade-in-up': 'fade-in-up 0.6s ease-out',
				'slide-in-left': 'slide-in-left 0.6s ease-out',
				'slide-in-right': 'slide-in-right 0.6s ease-out',
				'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
				'rotate-3d': 'rotate-3d 20s linear infinite',
				'scale-breath': 'scale-breath 4s ease-in-out infinite'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;