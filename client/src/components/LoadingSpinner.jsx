const spinnerSizes = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-8 w-8',
};

export const waitForMinimumSpinnerTime = async (startedAt) => {
  const remainingTime = 3000 - (Date.now() - startedAt);
  if (remainingTime > 0) {
    await new Promise((resolve) => setTimeout(resolve, remainingTime));
  }
};

const LoadingSpinner = ({ label = 'Loading...', size = 'md', className = '' }) => (
  <div role="status" aria-live="polite" className={`flex items-center justify-center gap-2 text-slate-600 ${className}`}>
    <span aria-hidden="true" className={`${spinnerSizes[size] || spinnerSizes.md} animate-spin rounded-full border-2 border-current border-t-transparent`} />
    <span className="text-sm">{label}</span>
  </div>
);

export default LoadingSpinner;
