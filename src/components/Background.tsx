const Background = () => {
  return (
    <>
    <div className="w-full h-screen fixed z-[2]">
      <div className="w-full py-10 flex justify-center text-zinc-600 text-xl font-semibold absolute top-[5%]" >MemoMate</div>
      <h1 className="text-[12vw] leading-none tracking-tighter absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] font-bold text-zinc-300 opacity-20">Notes</h1>
    </div>
    </>
  )
}

export default Background;
