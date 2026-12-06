import { useCallback, useState } from 'react'
import { InputGroup, InputGroupAddon, InputGroupInput } from '../ui/input-group'
import { Search } from 'lucide-react'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router';

export default function SearchBar({ className, category, search }) {
    const navigate = useNavigate();
    const [srcInput, setSrcInput] = useState(search || "");

    const handleSubmit = useCallback((e) => {
        e.preventDefault();
        const url = category
            ? `/courses/${category}?src=${srcInput}`
            : `/courses?src=${srcInput}`
        navigate(url);
    }, [srcInput, category])

    return (
        <div className={className}>
            <form onSubmit={handleSubmit}>
                <InputGroup>
                    <InputGroupInput 
                        value={srcInput} 
                        onChange={e => setSrcInput(e.target.value)} 
                        placeholder="Search courses by title..." 
                    />
                    <InputGroupAddon>
                        <Search className="size-4" />
                    </InputGroupAddon>
                    <InputGroupAddon align="inline-end">
                        <Button type="submit" size="sm" className="btn">
                            Search
                        </Button>
                    </InputGroupAddon>
                </InputGroup>
            </form>
        </div>
    )
}
