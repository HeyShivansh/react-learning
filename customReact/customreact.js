function customRender(reactElement, container) {
    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML=reactElement.children
    // domElement.setAttribute('href', reactElement.props.href)
    // domElement.setAttribute('target', reactElement.props.target)
    for (const prop in reactElement.props) {
        if (prop !== 'children') {
            domElement.setAttribute(prop, reactElement.props[prop])
        }
    }


    container.appendChild(domElement)
}
const reactElement = {
    type: 'a',
    props: {
        href: "https://reactjs.org",
        target: "_blank",
        
    },
    children: 'Hello, React!'
}

const mainContainer = document.querySelector('#root')

customRender(reactElement, mainContainer)