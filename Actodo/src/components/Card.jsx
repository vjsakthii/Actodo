const Card = (props) => {
    return (
        <>
            <div style={{ backgroundColor: props.backgroundColor }} className="px-10 py-5 text-center flex-grow border rounded-md">
                <h1 className="font-medium text-2xl">{props.title}</h1>
                <p>{props.subtitle}</p>
            </div>
        </>
    )
}

export default Card