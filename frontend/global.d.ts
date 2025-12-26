// global.d.ts

declare module '*.module.css';
declare module '*.module.scss';

// Allow importing components using the '@/components/...' path during incremental migration.
declare module '@/components/*' {
	const whatever: any;
	export default whatever;
}

declare module '@/components/ui/*' {
	const whatever: any;
	export const Button: any;
	export const Input: any;
	export const Label: any;
	export default whatever;
}
