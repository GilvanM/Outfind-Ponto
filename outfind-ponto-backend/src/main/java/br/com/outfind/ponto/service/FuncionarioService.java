package br.com.outfind.ponto.service;

import java.util.List;

import org.springframework.stereotype.Service;

import br.com.outfind.ponto.entity.Funcionario;
import br.com.outfind.ponto.repository.FuncionarioRepository;

@Service
public class FuncionarioService {

    private final FuncionarioRepository funcionarioRepository;

    public FuncionarioService(FuncionarioRepository funcionarioRepository) {
        this.funcionarioRepository = funcionarioRepository;
    }

    public Funcionario salvar(Funcionario funcionario) {
        return funcionarioRepository.save(funcionario);
    }

    public List<Funcionario> listarTodos() {
        return funcionarioRepository.findAll();
    }

    public void deletar(Long id) {
    funcionarioRepository.deleteById(id);
}

    public Funcionario atualizar(Long id, Funcionario funcionario) {

    Funcionario funcionarioExistente =
            funcionarioRepository.findById(id).orElseThrow();

    funcionarioExistente.setNome(funcionario.getNome());
    funcionarioExistente.setEmail(funcionario.getEmail());
    funcionarioExistente.setCargo(funcionario.getCargo());

    return funcionarioRepository.save(funcionarioExistente);
}
}