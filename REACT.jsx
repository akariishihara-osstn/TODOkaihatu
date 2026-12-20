<ul>
<li>
<span>タイトル</span>
<button>編集</button>
<button>削除</button>
</li>
</ul>
const InputForm = () => {
    <>
    <input 
    type='text'
    label='タイトル'
    />
    <button>作成</button>
    </>;
};

const EditForm = () => {
    <>
    <input
    type='text'
    label='新しいタイトル'
    value={newTitle}
    onChange={handleEditFormChanges}
    />
    <button onClick={()=>handleEditTodo}>編集を保存</button>
    <button onClick={()=>handleCloseEditForm}>キャンセル</button>
    </>;
};

const filterOptions = [
    { value:'all',label:'すべて'},
    { value:'notStarted',label:'未着手'},
    { value:'inProgress',label:'作業中'},
    { value:'done',label:'完了'},
];

const Filter = () => {
    return (
        <>
        <select>
        {filterOptions.map(({ value,label}) => (
            <option value={value}>{label}</option>
        ))}
        </select>
        </>
    );
};

