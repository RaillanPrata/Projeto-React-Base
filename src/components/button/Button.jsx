import './button.css'

const exibirAlerta = ({label}) => {
    

    const Button = () => {
        alert(`A label desse botão é ${label}`);
        };

        return (
            <button className="btn" onClick={Button}>{label}</button>
        )

}



export default exibirAlerta