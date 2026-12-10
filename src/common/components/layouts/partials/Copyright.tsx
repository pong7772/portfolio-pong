const Copyright = () => {
  return (
    <div className='flex flex-wrap items-center gap-1 px-3 py-1 text-xs text-neutral-600 dark:text-neutral-500'>
      <span>©</span>
      <span>{new Date().getFullYear()}</span>
      <a
        href='https://github.com/pong7772'
        target='_blank'
        rel='noopener noreferrer'
      >
        <span className='cursor-pointer font-medium hover:text-neutral-900 hover:dark:text-neutral-300'>
          Roth Samnang Visothipong
        </span>
      </a>
    </div>
  );
};

export default Copyright;
