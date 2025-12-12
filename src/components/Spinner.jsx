const Spinner = () => {
  return (
    <div className="fixed inset-0 flex justify-center items-center backdrop-blur-sm z-50 bg-grey-400">
      <div className="h-12 w-12 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
    </div>
  );
};

export default Spinner;
