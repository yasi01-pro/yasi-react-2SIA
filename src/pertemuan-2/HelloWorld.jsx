export default function HelloWorld(){
    return (
        <div>
            <h1>Hello World</h1>
            <p>Selamat Belajar ReactJs</p>
      <p>Selamat tidur nyenyak</p>
      <GreetingBinjai/>
      <QuoteText/>
        <UserCard 
	            nama="farras" 
	            nim="2457301051"
	            tanggal={new Date().toLocaleDateString()}
	          />

        </div>
    )
}

function GreetingBinjai(){
    return(
        <small>salam dari binjai, menyala wiii</small>
    )
}

function QuoteText() {
    const text = "Mulutmu Harimaumu";
    const text2 = "Aku ingin jadi macan";
    return (
        <div>
            <hr/>
            <p>{text.toLowerCase()}</p> 
            <p>{text2.toUpperCase()}</p>
        </div>
    )
}

function UserCard(props){
    return (
        <div>
            <hr/>
            <h3>Nama: {props.nama}</h3>
            <p>NIM: {props.nim}</p>
            <p>Tanggal: {props.tanggal}</p>
        </div>
    )
}