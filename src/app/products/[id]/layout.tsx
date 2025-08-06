
export default function ProductLayout({children}:{children:React.ReactNode}){
    return (
        <div>
            {children}
            <div>
                <h2 className="bg-slate-700 text-white p-4 m-10 rounded-lg hover:underline">Featured Products</h2>
            </div>
        </div>
        
    )

}